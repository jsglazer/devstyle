import SwiftUI
#if canImport(AppKit)
import AppKit
#elseif canImport(UIKit)
import UIKit
#endif

private struct DSThemeKey: EnvironmentKey {
    static let defaultValue = DSTheme.builtinDefault(.light)
}

public extension EnvironmentValues {
    /// The DevStyle theme for the current light/dark appearance.
    var dsTheme: DSTheme {
        get { self[DSThemeKey.self] }
        set { self[DSThemeKey.self] = newValue }
    }
}

public extension DSAppearance {
    var colorScheme: ColorScheme { self == .dark ? .dark : .light }

    init(_ scheme: ColorScheme) { self = scheme == .dark ? .dark : .light }

    /// The system's light/dark setting (not any appearance an app forced on its windows).
    @MainActor static var system: DSAppearance {
        #if canImport(AppKit)
        let match = NSApplication.shared.effectiveAppearance.bestMatch(from: [.darkAqua, .aqua])
        return match == .darkAqua ? .dark : .light
        #elseif canImport(UIKit)
        return UITraitCollection.current.userInterfaceStyle == .dark ? .dark : .light
        #else
        return .light
        #endif
    }
}

private struct DevStyleModifier: ViewModifier {
    let store: DevStyleStore
    @Environment(\.colorScheme) private var scheme

    func body(content: Content) -> some View {
        content.environment(\.dsTheme, store.theme(for: DSAppearance(scheme)))
    }
}

/// The theme for the app's own Light/Dark setting, and the window appearance its profile needs.
private struct DevStyleAppearanceModifier: ViewModifier {
    let store: DevStyleStore
    let requested: DSAppearance?
    @Environment(\.colorScheme) private var scheme

    func body(content: Content) -> some View {
        // the slot comes from the app's setting, else the system; when the window is forced
        // (both slots of one appearance) either slot shows a profile of that appearance
        let slot = requested ?? DSAppearance(scheme)
        content
            .environment(\.dsTheme, store.theme(for: slot))
            .preferredColorScheme(store.windowAppearance(requested: requested)?.colorScheme)
    }
}

public extension View {
    /// Put the store's theme for the current appearance into the environment as `\.dsTheme`.
    func devStyle(_ store: DevStyleStore) -> some View {
        modifier(DevStyleModifier(store: store))
    }

    /// Like `devStyle(_:)`, and also give the window the shown profile's appearance (a dark
    /// profile in light mode gets a dark window), as DevTex does.
    ///
    /// - Parameter requested: the app's own Light/Dark setting, or nil to follow the system.
    func devStyle(_ store: DevStyleStore, requested: DSAppearance?) -> some View {
        modifier(DevStyleAppearanceModifier(store: store, requested: requested))
    }
}

/// View ▸ Style Profile: every profile, light and dark together in one list sorted by name, with
/// a check mark on the one showing. Picking one shows it in both light and dark mode (see
/// `DevStyleStore.chooseProfile(_:)`). Put it in a `CommandGroup` or `CommandMenu`.
public struct DSStyleProfileMenu: View {
    private let store: DevStyleStore
    private let requested: DSAppearance?
    private let onError: (Error) -> Void

    /// - Parameters:
    ///   - requested: the app's own Light/Dark setting, or nil to follow the system.
    ///   - onError: called when the shared style could not be written.
    public init(store: DevStyleStore, requested: DSAppearance? = nil, onError: @escaping (Error) -> Void = { _ in }) {
        self.store = store
        self.requested = requested
        self.onError = onError
    }

    public var body: some View {
        Picker("Style Profile", selection: Binding(
            get: { store.activeProfileID(requested: requested, system: .system) },
            set: { id in
                do { try store.chooseProfile(id) } catch { onError(error) }
            }
        )) {
            ForEach(store.menuProfiles) { profile in
                Text(profile.name).tag(profile.id)
            }
        }
    }
}

/// Settings ▸ Style: the "Follow shared style" switch (macOS with the shared folder) and one
/// light and one dark profile picker. Problems with a profile are listed here, never as alerts.
/// Put it in a `Form`.
public struct DSStyleSettingsSection: View {
    private let store: DevStyleStore
    private let appName: String
    private let systemHint: String?
    @State private var error: String?

    /// - Parameters:
    ///   - appName: shown in the hint ("Using DevMarkdown's own profiles").
    ///   - systemHint: replaces the hint where there is no shared folder (iOS).
    public init(store: DevStyleStore, appName: String, systemHint: String? = nil) {
        self.store = store
        self.appName = appName
        self.systemHint = systemHint
    }

    public var body: some View {
        // reading the store's observable values here keeps the section live when another app
        // changes the shared style
        let follow = store.followsShared
        Section("Style") {
            if store.canShare {
                Toggle("Follow shared style (all DevStyle apps)", isOn: Binding(
                    get: { follow },
                    set: { store.setFollowsShared($0) }
                ))
            }
            picker("Light profile", slot: .light)
            picker("Dark profile", slot: .dark)
            Text(hint(follow: follow))
                .font(.caption)
                .foregroundStyle(.secondary)
                .fixedSize(horizontal: false, vertical: true)
            if let error {
                Label(error, systemImage: "exclamationmark.triangle")
                    .font(.caption)
                    .foregroundStyle(.orange)
            }
            ForEach(Array(store.issues.enumerated()), id: \.offset) { _, issue in
                Label(issue, systemImage: "exclamationmark.triangle")
                    .font(.caption)
                    .foregroundStyle(.orange)
            }
        }
    }

    private func hint(follow: Bool) -> String {
        guard store.canShare else {
            return systemHint ?? "DevStyle's built-in profiles, one for light and one for dark appearance."
        }
        let folder = store.folder?.url.path ?? ""
        let pick = "View ▸ Style Profile shows one profile in both light and dark mode."
        return follow
            ? "Following the shared style: changing these profiles changes every app that follows it. \(pick) Profiles live in \(folder)."
            : "Using \(appName)'s own profiles: other apps are not affected. \(pick) Profiles live in \(folder)."
    }

    private func picker(_ title: String, slot: DSAppearance) -> some View {
        Picker(title, selection: Binding(
            get: { DSSelection.resolve(store.config, store.preference, slot) },
            set: { id in
                do {
                    error = nil
                    try store.chooseProfiles(light: slot == .light ? id : nil, dark: slot == .dark ? id : nil)
                } catch {
                    self.error = "Could not change the shared style: \(error.localizedDescription)"
                }
            }
        )) {
            ForEach(store.slotProfiles(for: slot)) { profile in
                Text(profile.appearance == slot ? profile.name : "\(profile.name) (\(profile.appearance.rawValue))")
                    .tag(profile.id)
            }
        }
    }
}
