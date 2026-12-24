# DevStyle

[![GitHub release](https://img.shields.io/github/v/release/jsglazer/devstyle?logo=github)](https://github.com/jsglazer/devstyle/releases) [![License](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/jsglazer/devstyle/blob/main/LICENSE) [![Made with Claude](https://img.shields.io/badge/Made_with-Claude-D97756?logo=anthropic)](https://claude.ai) [![CI](https://github.com/jsglazer/devstyle/actions/workflows/ci.yml/badge.svg)](https://github.com/jsglazer/devstyle/actions/workflows/ci.yml) [![CodeQL](https://github.com/jsglazer/devstyle/actions/workflows/codeql.yml/badge.svg)](https://github.com/jsglazer/devstyle/actions/workflows/codeql.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/jsglazer/devstyle/badge)](https://securityscorecards.dev/viewer/?uri=github.com/jsglazer/devstyle)

One shared look for all my apps (devtex, DevNotes, DevMarkdown, DevPDF, and future apps). DevStyle defines a fixed list of named style values (`--ds-*` CSS variables) and a set of **profiles**, each a small CSS file that sets every value. Each app reads the active profile in its own way, so changing the profile restyles every app.

Status: **1.0.10.** The contract, the sample profiles, the web package (`@devstyle/web`) and the Swift package (`DevStyleKit`) are done. devtex follows DevStyle from 1.0.7. 1.0.3 adds per-level heading colours (contract 1.1.0). 1.0.4 reports a token from a newer contract as a note, not a problem. 1.0.5 adds the shared app UI to `DevStyleKit` (one combined View ▸ Style Profile list, the Settings ▸ Style section, and the window appearance rule), so every app picks profiles the same way (see [Choosing a profile](#choosing-a-profile)). 1.0.7 puts the contrast rules and the colour format in `tokens.json`, so the checker, the web package and `DevStyleKit` all apply the same rules. 1.0.8 adds the `path` colour (contract 1.2.0). 1.0.9 adds the `heading-bg` colour (contract 1.3.0). 1.0.10 fixes edge cases: a shared folder that can't be written, a profile edited in place, and sizes such as `infpx`.

## Preview

Run `node scripts/check.mjs`, then open `preview/index.html` in a browser. Pick a profile, switch to its light/dark pair, or show all eight side by side. The page is styled only with `--ds-*` values, as an app's base stylesheet would be.

## Profiles

| Profile | Light | Dark |
|---|---|---|
| Default (from DevTex: neutral Apple greys, indigo accent) | `default-light.css` | `default-dark.css` |
| Paper (warm cream, sepia accent, serif headings) | `paper-light.css` | `paper-dark.css` |
| High Contrast (black/white, strong highlights, larger text) | `high-contrast-light.css` | `high-contrast-dark.css` |
| Solarized (Ethan Schoonover's palette, adjusted slightly for contrast) | `solarized-light.css` | `solarized-dark.css` |

Profiles come in light/dark pairs. An app shows the light member or the dark member depending on the system appearance.

## Profile format

```css
/* devstyle: name="Paper Light" appearance=light pair=paper-dark */
/* One-line description. */
:root {
  color-scheme: light;
  --ds-bg: #f7f3e8;
  /* …every token in tokens.json, exactly once… */
}
```

- The first line is the header: display name, `appearance` (`light` or `dark`) and `pair` (the file id of the other member). Native apps use `appearance` to set the window's light/dark mode.
- Set every token in `tokens.json` once, and nothing else with a `--ds-` prefix.
- Values must match the token's type: `color` is `#hex`, `rgb()` or `rgba()` only (no named colours and no `color-mix()`, so native apps can read every value); `px`; plain `number`; `font` is a family list; `shadow` and `filter` are web only.
- Native apps read only the checked values, but a web view gets the whole file, so any other rules in it apply there too. Treat a profile like code: use only files you trust.
- `scripts/check.mjs` enforces all of this, plus minimum contrast for text pairs (WCAG 4.5:1 for text, 3:1 for muted text, comments and line numbers).

## Token contract

`tokens.json` is the contract (version 1.3.0): 67 tokens in nine groups (surface, text, accent, status, editing, syntax, type, shape, page), each with a type and description. Apps may rely only on these names. Each app keeps its own variable names as aliases, for example `--dt-bg: var(--ds-bg)`, so its stylesheet barely changes.

Contract versioning: adding a token is a minor version (profiles must add it). Renaming or removing one is a major version. 1.1.0 added `syn-heading-1` … `syn-heading-6`, one colour per heading level (Markdown `#` to `######`, LaTeX `\part`/`\chapter` down to `\subparagraph`). `syn-heading` stays the single colour for apps that don't tell levels apart. Each level needs 3:1 contrast on `editor-bg`. 1.2.0 added `path`, the colour of the current folder's path (used by DevFiles). It equals `muted` in every built-in and needs 3:1 contrast on `bg`; an app should use the profile's own `muted` when a profile doesn't set it. 1.3.0 added `heading-bg`, the background of section headings in sidebars and lists (used by DevFiles). It equals `selection` in every built-in; an app should use the profile's own `selection` when a profile doesn't set it.

`tokens.json` also holds the **contrast rules** (`contrast`) and the one definition of a valid colour (`colorPattern`: integers 0–255, alpha 0–1). The checker reads both directly; the packages get them through the generated files. `fixtures/colors.json` lists good and bad colours that the checker, the web tests and the Swift tests must all agree on. In Swift, `DSContrast.problems(in: profile.values)` gives the same contrast verdict as the checker.

## How apps use it

- **Web views** (devtex, DevMarkdown's editor and preview, DevPDF) load the profile text as a stylesheet inside cascade layers: `@layer app-base, ds-profile, app-override, user`. The app's own base styles sit at the bottom. The shared profile overrides them. An optional per-app override and the user's own CSS sit on top.
- **Native views** (DevNotes, and the native sidebars and settings in DevMarkdown and DevPDF) read only the `--ds-name: value;` lines through `DevStyleKit`, which checks each value against its type. Arbitrary CSS never reaches native text rendering. This keeps DevNotes' existing security rule.
- Native menus, title bars, toolbars and standard controls are not themed. They follow the system appearance and accent.

## Choosing a profile

Every app offers the same two controls (DevTex since 1.0.10, the Swift apps through `DevStyleKit` 1.0.5):

- **Settings ▸ Style:** the **Follow shared style** switch, plus one light and one dark profile. The app shows the one for the current appearance and switches live.
- **View ▸ Style Profile:** every profile, light and dark together in one list sorted by name (Default Dark, Default Light, … Solarized Light), plus custom profiles in the shared folder, with a check mark on the one showing. Picking one shows it in **both** light and dark mode (both slots get that id). Pick a light and a dark profile in Settings to switch with the system again.
- **Window appearance:** the window takes the shown profile's `appearance`, so a dark profile in light mode gets a dark title bar, scroll bars and controls.
- While the app follows the shared style, both controls change `devstyle.json` for every app that follows it; otherwise only the app's own preference.

## Shared folder

All apps share one folder, so one change restyles every app that follows the shared choice:

```
~/Library/Group Containers/PWGXN26URQ.com.jsglazer.devstyle/DevStyle/
  devstyle.json        { "version": 1, "light": "default-light", "dark": "default-dark" }
  profiles/<id>.css
```

- **Sandboxed Mac apps** add the App Group `PWGXN26URQ.com.jsglazer.devstyle` to `com.apple.security.application-groups`. This was tested on macOS 26 with Developer ID and notarized apps: no prompt and no provisioning profile needed. See `spikes/app-group/README.md`.
- **Every app, sandboxed or not, must locate the folder through the system**, never by building the path: call `FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "PWGXN26URQ.com.jsglazer.devstyle")` and use `<container>/DevStyle`. On macOS 15+ that call is what grants the process access to the container. An app that opens the hand-built path gets "… would like to access data from other apps" on every launch (Allow lasts only until it quits), even with the entitlement and a provisioning profile. DevTex 1.0.12 hit this; 1.0.13 fixed it.
  - **Swift apps:** `DSStore()` / `DSFolder.appGroup()` already do this.
  - **Unsandboxed apps** (devtex) still need the App Group entitlement. Tauri apps do the lookup in Rust with `objc2-foundation` (feature `NSFileManager`):

    ```rust
    use objc2_foundation::{NSFileManager, NSString};
    let id = NSString::from_str("PWGXN26URQ.com.jsglazer.devstyle");
    let folder = NSFileManager::defaultManager()
        .containerURLForSecurityApplicationGroupIdentifier(&id)
        .and_then(|url| url.path())
        .map(|p| std::path::PathBuf::from(p.to_string()).join("DevStyle"));
    ```

    `macSharedFolder(home)` in the web package only gives the usual path for display, logs and tests. Don't open files at that path.
- The first app to start copies the built-in profiles and a default `devstyle.json` into the folder. Edited files are never overwritten, so your changes survive. A file that is exactly an older released built-in, never edited, is replaced by the current one so it gets new tokens. `profiles-history.json` lists the SHA-256 of every released built-in (taken without trailing newlines). When a release changes a profile, run `node scripts/check.mjs --record <version>`.
- Apps watch the folder and re-apply on change. Save profile edits atomically (most editors do), because watching a directory sees file replacements, not in-place writes.
- **Per-app opt-out:** each app stores its own preference (`follow: true` by default; otherwise its own light/dark profile ids). Swift apps keep it in UserDefaults under `DevStylePreference`.
- iOS apps can't use a team-prefixed group; they use built-ins or their own group until iCloud sync exists.

## Web package: `@devstyle/web`

In `packages/web`: TypeScript, no runtime dependencies, compiled output committed in `dist/`.

```jsonc
// package.json (pnpm)
"@devstyle/web": "github:jsglazer/devstyle#1.0.5&path:packages/web"
```

```ts
import { DevStyle, LAYER_ORDER_CSS, pairProfiles, type FolderHost } from '@devstyle/web';

// The app supplies file access to the shared folder (e.g. Tauri commands); null = built-ins only.
const host: FolderHost = { read, write, list, watch };
const style = new DevStyle({
  host,
  preference: { follow: true },
  onApply: (s) => setWindowAppearance(s.profile.header?.appearance), // native light/dark
});
await style.start(); // installs built-ins, applies, follows appearance + folder changes
style.setLayer('user', userCss); // optional per-user CSS on top
const pairs = pairProfiles(await style.listProfiles()); // for a picker
```

Start the app's own stylesheet with `LAYER_ORDER_CSS` (`@layer app-base, ds-profile, app-override, user;`) and put its defaults in `@layer app-base`: unlayered rules beat every layer. The profile is applied as a constructable stylesheet (or a `<style>` fallback). Tests: `cd packages/web && pnpm test`.

## Swift package: `DevStyleKit`

macOS 14+ and iOS 17+, Swift 6. Add `https://github.com/jsglazer/devstyle` as a SwiftPM dependency (from `1.0.5`).

```swift
import DevStyleKit

@main struct MyApp: App {
    @State private var style = DevStyleStore() // App Group folder, preference from UserDefaults
    var body: some Scene {
        WindowGroup { ContentView().devStyle(style) }
    }
}

struct ContentView: View {
    @Environment(\.dsTheme) private var theme
    var body: some View {
        Text("Hello").font(theme.uiFont).foregroundStyle(theme.color("fg")).background(theme.color("bg"))
    }
}

// Web content: the active profile inside the same cascade layers.
webView.configuration.userContentController.addUserScript(DSWebInjector.userScript(css: theme.profile.css))
```

The app UI every DevStyle app shares (see [Choosing a profile](#choosing-a-profile)):

```swift
WindowGroup { ContentView().devStyle(style, requested: nil) } // nil = follow the system; also forces the window's appearance
    .commands {
        CommandGroup(after: .toolbar) { DSStyleProfileMenu(store: style) } // View ▸ Style Profile
    }
Settings { Form { DSStyleSettingsSection(store: style, appName: "MyApp") } }
```

- `devStyle(_:requested:)` takes the app's own Light/Dark setting (nil = system) and applies `preferredColorScheme` from `DSSelection.windowAppearance`.
- `store.chooseProfile(id)` (the menu) sets both slots; `store.chooseProfiles(light:dark:)` (Settings) sets one or both; `store.setFollowsShared(_:)` turns following on or off.

- The parser reads only `--ds-name: value;` lines and checks each against its token type. Arbitrary CSS never reaches native rendering.
- Missing or invalid values fall back to the built-in Default of the same appearance.
- `DSFontResolver` maps CSS families: `-apple-system`/`system-ui` → system font, `ui-monospace`/`SF Mono` → system monospaced, `serif` → system serif, otherwise the first installed family.
- `store.menuProfiles` is the combined list, `store.slotProfiles(for:)` one appearance's list, and `store.pairs` the light/dark pairs. `store.setShared(...)` changes the choice for every app, and `store.setPreference(...)` changes only this one.
- Tests: `swift test` (Swift Testing).

## Generated files

`node scripts/check.mjs` checks the profiles, then rewrites the generated files: `preview/manifest.js`, `packages/web/src/generated.ts` and `swift/Sources/DevStyleKit/Generated.swift` (the token table and built-in profile text). Run it after changing `tokens.json` or a profile. CI fails if a generated file is stale.

## Roadmap

1. Done: devtex (1.0.10), DevNotes (1.0.34), DevMarkdown (1.0.37) and DevPDF (1.0.5) all follow DevStyle and pick profiles the same way (see [Choosing a profile](#choosing-a-profile)).
2. Future apps start from DevStyle through the Apps NewBuild conventions (`Conventions by Stack`, section B).
3. Later: sync profiles to iPad/iPhone through iCloud.

## Adding a profile

Copy a profile pair, rename both files, update the headers (`name` and `pair`), change values, and run `node scripts/check.mjs` until it reports OK.

## License

MIT
