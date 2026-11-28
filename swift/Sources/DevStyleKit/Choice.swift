import Foundation

/// Choosing profiles the way every DevStyle app does (the same rules as DevTex):
///
/// - Settings picks one light and one dark profile; the app shows the one for the current
///   appearance.
/// - View ▸ Style Profile lists every profile, light and dark together, and picking one shows it
///   in both appearances (both slots get the same id).
/// - The window takes the shown profile's own appearance, so a dark profile in light mode gets a
///   dark title bar, scroll bars and controls.
///
/// While the app follows the shared style, a choice changes `devstyle.json` for every app that
/// follows it; otherwise it changes only this app's preference.
public extension DSSelection {
    /// The window appearance to force, or nil to follow the system.
    ///
    /// - Parameters:
    ///   - requested: the appearance the app asks for (its own Light/Dark setting), or nil for
    ///     "follow the system".
    ///   - light: the appearance of the profile in the light slot.
    ///   - dark: the appearance of the profile in the dark slot.
    static func windowAppearance(requested: DSAppearance?, light: DSAppearance, dark: DSAppearance) -> DSAppearance? {
        if let requested { return requested == .dark ? dark : light }
        // following the system: force only when both slots agree (one profile picked for both,
        // or two profiles of the same appearance); otherwise each slot shows in its own mode
        return light == dark ? light : nil
    }

    /// The slot whose profile is showing.
    ///
    /// - Parameters:
    ///   - requested: the app's own Light/Dark setting, or nil to follow the system.
    ///   - system: the system appearance (ignored when `requested` is set).
    static func activeSlot(requested: DSAppearance?, system: DSAppearance) -> DSAppearance {
        requested ?? system
    }

    /// Every profile for the combined View ▸ Style Profile list: light and dark together, sorted
    /// by name (the same order as DevTex's menu).
    static func menuProfiles(_ profiles: [DSProfileInfo]) -> [DSProfileInfo] {
        profiles.sorted { $0.name == $1.name ? $0.id < $1.id : $0.name < $1.name }
    }

    /// Profiles of one appearance for a Settings picker, plus `current` when it is of the other
    /// appearance (e.g. one profile picked for both slots from the menu).
    static func slotProfiles(_ profiles: [DSProfileInfo], appearance: DSAppearance, current: String) -> [DSProfileInfo] {
        var list = menuProfiles(profiles.filter { $0.appearance == appearance })
        if list.contains(where: { $0.id == current }) == false, let other = profiles.first(where: { $0.id == current }) {
            list.append(other)
        }
        return list
    }
}

public extension DevStyleStore {
    /// True where there is a shared DevStyle folder to follow (macOS with the App Group).
    var canShare: Bool { folder != nil }

    /// True while the app follows the shared style.
    var followsShared: Bool { canShare && preference.follow }

    /// The profile id chosen for a slot.
    func profileID(for slot: DSAppearance) -> String {
        theme(for: slot).profile.id
    }

    /// Turn "Follow shared style" on or off. Turning it off keeps the profiles that are showing.
    func setFollowsShared(_ on: Bool) {
        guard canShare else { return }
        setPreference(on ? .followShared : DSAppPreference(follow: false, light: config.light, dark: config.dark))
    }

    /// Choose the profile for one or both slots (nil keeps that slot's current profile).
    func chooseProfiles(light: String? = nil, dark: String? = nil) throws {
        let newLight = light ?? DSSelection.resolve(config, preference, .light)
        let newDark = dark ?? DSSelection.resolve(config, preference, .dark)
        if followsShared {
            try setShared(DSSharedConfig(light: newLight, dark: newDark))
        } else {
            setPreference(DSAppPreference(follow: false, light: newLight, dark: newDark))
        }
    }

    /// View ▸ Style Profile: show one profile in both light and dark mode.
    func chooseProfile(_ id: String) throws {
        try chooseProfiles(light: id, dark: id)
    }

    /// Every profile, light and dark together, sorted by name.
    var menuProfiles: [DSProfileInfo] { DSSelection.menuProfiles(profiles) }

    /// Profiles of one appearance for a Settings picker, plus that slot's current profile.
    func slotProfiles(for slot: DSAppearance) -> [DSProfileInfo] {
        DSSelection.slotProfiles(profiles, appearance: slot, current: DSSelection.resolve(config, preference, slot))
    }

    /// The window appearance to force for the app's own setting (nil = follow the system).
    func windowAppearance(requested: DSAppearance?) -> DSAppearance? {
        DSSelection.windowAppearance(requested: requested, light: light.appearance, dark: dark.appearance)
    }

    /// The id of the profile showing now.
    func activeProfileID(requested: DSAppearance?, system: DSAppearance) -> String {
        profileID(for: DSSelection.activeSlot(requested: requested, system: system))
    }
}
