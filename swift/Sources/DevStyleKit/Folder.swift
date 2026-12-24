import CryptoKit
import Foundation

/// The shared profile folder:
///
///     DevStyle/
///       devstyle.json        { "version": 1, "light": "default-light", "dark": "default-dark" }
///       profiles/<id>.css
///
/// On macOS it lives in the App Group container `PWGXN26URQ.com.jsglazer.devstyle`. Every app,
/// sandboxed or not, needs `com.apple.security.application-groups` with that id in its entitlements,
/// and must locate the folder with `appGroup()` (containerURL), never a hand-built path: on macOS 15+
/// that call is what grants access, and opening the path directly prompts on every launch.
public struct DSFolder: Sendable, Hashable {
    public static let macGroupId = "PWGXN26URQ.com.jsglazer.devstyle"
    public static let folderName = "DevStyle"
    public static let configFile = "devstyle.json"
    public static let profilesDir = "profiles"

    public let url: URL

    public init(url: URL) {
        self.url = url
    }

    /// The App Group folder, or nil when this app lacks the group entitlement.
    public static func appGroup(_ groupId: String = macGroupId) -> DSFolder? {
        FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: groupId)
            .map { DSFolder(url: $0.appendingPathComponent(folderName, isDirectory: true)) }
    }

    public var configURL: URL { url.appendingPathComponent(Self.configFile) }
    public var profilesURL: URL { url.appendingPathComponent(Self.profilesDir, isDirectory: true) }

    public func profileURL(_ id: String) -> URL? {
        DSSelection.isValidId(id) ? profilesURL.appendingPathComponent("\(id).css") : nil
    }

    /// True when `data` is exactly an older released version of built-in `id` (never edited).
    public static func isOutdatedBuiltin(id: String, data: Data) -> Bool {
        guard let old = DSGenerated.previousBuiltinHashes[id], !old.isEmpty else { return false }
        if let current = DSGenerated.builtinProfiles[id], data == Data(current.utf8) { return false }
        // hashed without trailing newlines, like profiles-history.json
        var trimmed = data
        while trimmed.last == UInt8(ascii: "\n") { trimmed.removeLast() }
        let hex = SHA256.hash(data: trimmed).map { String(format: "%02x", $0) }.joined()
        return old.contains(hex)
    }

    /// Copy built-in profiles and a default devstyle.json into the folder. Never overwrites
    /// an edited file. A file that is exactly an older released built-in (never edited) is
    /// replaced by the current one, so new tokens reach it. Returns the paths written,
    /// relative to the folder.
    @discardableResult
    public func installBuiltins() throws -> [String] {
        let fm = FileManager.default
        try fm.createDirectory(at: profilesURL, withIntermediateDirectories: true)
        var written: [String] = []
        for (id, css) in DSGenerated.builtinProfiles.sorted(by: { $0.key < $1.key }) {
            guard let u = profileURL(id) else { continue }
            if fm.fileExists(atPath: u.path) {
                guard let existing = try? Data(contentsOf: u), Self.isOutdatedBuiltin(id: id, data: existing) else { continue }
            }
            try Data(css.utf8).write(to: u, options: .atomic)
            written.append("\(Self.profilesDir)/\(id).css")
        }
        if !fm.fileExists(atPath: configURL.path) {
            try DSSelection.serialize(.default).write(to: configURL, options: .atomic)
            written.append(Self.configFile)
        }
        return written
    }

    public func readConfig() -> (config: DSSharedConfig, issues: [String]) {
        DSSelection.parseConfig(try? Data(contentsOf: configURL))
    }

    /// Change the shared choice. Every app following the shared style picks this up.
    public func writeConfig(_ config: DSSharedConfig) throws {
        try FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        try DSSelection.serialize(config).write(to: configURL, options: .atomic)
    }

    /// Profiles in the folder plus any built-ins it lacks, sorted by name.
    public func listProfiles() -> [DSProfileInfo] {
        DSFolder.listProfiles(in: self)
    }

    static func listProfiles(in folder: DSFolder?) -> [DSProfileInfo] {
        var out: [String: DSProfileInfo] = [:]
        func add(_ id: String, _ text: String) {
            if let h = DSProfileParser.parseHeader(text) {
                out[id] = DSProfileInfo(id: id, name: h.name, appearance: h.appearance, pair: h.pair)
            }
        }
        for (id, css) in DSGenerated.builtinProfiles { add(id, css) }
        if let folder, let files = try? FileManager.default.contentsOfDirectory(atPath: folder.profilesURL.path) {
            for f in files where f.hasSuffix(".css") {
                let id = String(f.dropLast(4))
                guard let u = folder.profileURL(id), let text = try? String(contentsOf: u, encoding: .utf8) else { continue }
                add(id, text)
            }
        }
        return out.values.sorted { $0.name < $1.name }
    }

    /// The folder's copy if present and valid, else the built-in one; nil if neither exists.
    public func loadProfile(_ id: String) -> DSProfile? {
        DSFolder.loadProfile(id, in: self)
    }

    static func loadProfile(_ id: String, in folder: DSFolder?) -> DSProfile? {
        guard DSSelection.isValidId(id) else { return nil }
        let builtin = DSGenerated.builtinProfiles[id]
        if let folder, let u = folder.profileURL(id), let text = try? String(contentsOf: u, encoding: .utf8) {
            let parsed = DSProfileParser.parse(id: id, css: text)
            guard parsed.header == nil, let builtin else { return parsed }
            let fb = DSProfileParser.parse(id: id, css: builtin)
            return DSProfile(id: id, header: fb.header, values: fb.values, css: fb.css,
                             issues: parsed.issues + ["\(id): using the built-in copy instead"] + fb.issues,
                             notes: parsed.notes + fb.notes)
        }
        return builtin.map { DSProfileParser.parse(id: id, css: $0) }
    }
}

/// Watches the folder, its profiles directory and the files in them; calls `onChange` on the main queue.
/// Works across apps: a change written by one app is seen by every other app watching.
public final class DSFolderWatcher: @unchecked Sendable {
    private let folder: DSFolder
    private let onChange: @Sendable () -> Void
    private let lock = NSLock()
    private var folders: [DispatchSourceFileSystemObject] = []
    /// An editor that writes into a file in place changes no folder, so the files are watched as well.
    private var files: [DispatchSourceFileSystemObject] = []
    private var isCancelled = false

    public init(folder: DSFolder, onChange: @escaping @Sendable () -> Void) {
        self.folder = folder
        self.onChange = onChange
        try? FileManager.default.createDirectory(at: folder.profilesURL, withIntermediateDirectories: true)
        folders = [folder.url, folder.profilesURL].compactMap { dir in
            Self.source(dir) { [weak self] in
                self?.watchFiles() // a file may be new, or replaced by another one
                onChange()
            }
        }
        watchFiles()
    }

    private func watchFiles() {
        let profiles = (try? FileManager.default.contentsOfDirectory(at: folder.profilesURL, includingPropertiesForKeys: nil)) ?? []
        let watched = ([folder.configURL] + profiles.filter { $0.pathExtension == "css" }).compactMap { Self.source($0, onChange) }
        lock.lock()
        let old = isCancelled ? watched : files
        if isCancelled == false { files = watched }
        lock.unlock()
        old.forEach { $0.cancel() }
    }

    private static func source(_ url: URL, _ handler: @escaping @Sendable () -> Void) -> DispatchSourceFileSystemObject? {
        let fd = open(url.path, O_EVTONLY)
        guard fd >= 0 else { return nil }
        let src = DispatchSource.makeFileSystemObjectSource(
            fileDescriptor: fd, eventMask: [.write, .rename, .delete, .extend, .attrib], queue: .main)
        src.setEventHandler(handler: handler)
        src.setCancelHandler { close(fd) }
        src.resume()
        return src
    }

    public func cancel() {
        lock.lock()
        let all = folders + files
        folders = []
        files = []
        isCancelled = true
        lock.unlock()
        all.forEach { $0.cancel() }
    }

    deinit { cancel() }
}
