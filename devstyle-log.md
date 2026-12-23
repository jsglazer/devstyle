# devstyle log

## 2026-11-26 — 1.0.0: repo, token contract, sample profiles

**Prompt:** "devtex Update003 is running now :( … 3. ok -- can you create the repo or do I need to do it? It will live in `~/Dev/2-Projects/Other/devstyle` locally so I can also have it on laptop MBA; yes pleaes built those sample styles … I suppose it's worth asking if all 4 apps could be rebuilt the same way to make this easier..." Answers given in the question dialog: public repo, devtex look as Default, build now.

**Output:** Created https://github.com/jsglazer/devstyle (public) from `~/Dev/2-Projects/Other/devstyle`, commit `7c38b83`. Contents: `tokens.json` (59 tokens, 9 groups), 8 profiles in `profiles/`, `scripts/check.mjs` (header, completeness, types, pairs, WCAG contrast; writes `preview/manifest.js`), `preview/index.html`, README, MIT LICENSE, CI workflow. The first check failed 14 contrast pairs (mostly Solarized, plus line numbers in Default Light and Paper Light). I fixed the values, and the check passes. I rendered Default Light, Solarized Dark, Paper Light and High Contrast Dark headless in Chrome and looked at them, which caught an editor line-spacing bug in the preview page, now fixed.

| # | Issue | Fix |
|---|---|---|
| 1 | No shared style contract across apps | `tokens.json`: 59 typed `--ds-*` tokens |
| 2 | Sample profiles requested | Default, Paper, High Contrast, Solarized, each light and dark |
| 3 | Profiles could drift or be unreadable | `scripts/check.mjs` checks completeness, types, pairs and contrast; CI runs it |
| 4 | Solarized and two gutters failed contrast | Adjusted text, accent and comment colours slightly |
| 5 | Preview editor showed blank lines between code lines | `white-space: pre` only on line divs |

**Session summary (as presented):**

I created the repo myself: **https://github.com/jsglazer/devstyle** (public), cloned locally at `~/Dev/2-Projects/Other/devstyle`. To get it on the MBA, run `gh repo clone jsglazer/devstyle ~/Dev/2-Projects/Other/devstyle`.

**What's in 1.0.0**
- `tokens.json` is the contract: 59 named style values in 9 groups (surface, text, accent, status, editing, syntax, type, shape, page). Each has a type, so native apps can check it.
- **8 profiles:** Default (DevTex's current look), Paper, High Contrast and Solarized, each as a Light and Dark pair.
- `scripts/check.mjs` fails a profile that's missing a value, has a wrong value type or a broken light/dark pair, or has text too faint to read (WCAG contrast). Its first run caught 14 low-contrast pairs, mostly in Solarized, whose standard colours are famously soft. I adjusted those slightly, and it now passes. GitHub CI runs it on every push.
- `preview/index.html` is a mock DevTex screen (toolbar, outline, editor with syntax colours and highlights, preview, PDF pages, dialog, status bar) styled only with the shared values. You can pick a profile, switch to its pair, show all 8 side by side, and see every value. Open it in a browser. I rendered four of the profiles and checked them by eye.

**devtex Update003 running now:** it's fine to let it finish. The only extra work later is making devtex's own `--dt-` names aliases of the `--ds-` ones and pointing its loader at the shared folder. Its own `themes/` folder becomes the per-app override layer. That's a small change, not a redo.

**Should all 4 apps be rebuilt the same way?** My advice: no. DevStyle already makes the different stacks cheap to support. There are only two adapters to write, once each: a web loader and a Swift `DevStyleKit`. A rewrite would cost far more:
- DevNotes is native on purpose. It has native text editing, CloudKit sync and iOS, plus the rule that arbitrary CSS never reaches native text. Rewriting it as a web app would lose those and would be the biggest job of the four.
- mdview and pdf-markup already share one pattern: a native Swift window with web content inside it. So the apps are less mixed than they look: really two patterns, plus devtex on Tauri.
- **For future apps**, I'd make that Swift-window-plus-web-content pattern the standard. Apple's sandbox, App Groups (the shared profile folder) and iCloud are all easiest there, and both DevStyle adapters apply. Go fully native only when the text editing itself must be native, as in DevNotes. I'd add this to the Apps NewBuild checklist along with DevStyle.

**Assumptions I made:** apps can opt out of the shared style (with "follow shared" as the default), and iPad/iPhone sync is a later step. Both are written into the README roadmap.

**Not done yet:** the web loader, `DevStyleKit`, the shared folder (App Group, which still needs checking for apps distributed outside the App Store), and the app changes. There's also no VaultDEV project folder or Dev file for devstyle yet. I can create `~/VaultDEV/2-Projects/Other/devstyle/` with a Dev file and an Update000 for the next phase if you want.

## 2026-11-26 19:25 — 1.0.3: per-level heading tokens, upgrade for old built-ins

**Prompt:** "1. add per-level tokens" (for the DevNotes adoption, Update16)

**Output:**
- Contract 1.1.0 adds `syn-heading-1` … `syn-heading-6`, one colour per heading level. Every built-in sets them: Default carries DevNotes' rainbow, darkened to meet contrast in light mode. Each level is checked for 3:1 contrast on `editor-bg`.
- Built-in upgrade: apps never overwrite edited profiles, but a folder file that is exactly an older released built-in is now replaced by the current one, so new tokens reach copies installed by older apps (devtex 1.0.7 installs 1.0.2 copies). `profiles-history.json` records released hashes, `check.mjs --record <version>` adds them, and the generated `PREVIOUS_BUILTIN_HASHES` / `previousBuiltinHashes` drive `installBuiltins`, which compares without trailing newlines.
- The Swift built-in strings now keep the file's final newline, matching web installs.
- Tests: web 17 and Swift 18, both passing, including upgrade and edited-file cases. Version 1.0.3.

## 2026-11-28 11:35 — 1.0.4: unknown tokens are notes, not problems

**Prompt:** "yes go ahead and make the change and log it" (after DevTex 1.0.8 showed "Config problems: 6" on startup)

**Output:**
- Cause: DevNotes 1.0.33 (DevStyle 1.0.3) upgraded the shared folder's unedited built-ins to contract 1.1.0, adding `syn-heading-1` … `syn-heading-6`. DevTex 1.0.8 pins DevStyle 1.0.2, so its parser reported each of the six as a problem in the active profile.
- `parseProfile` (web) and `DSProfileParser.parse` (Swift) now put an unknown `--ds-*` token in a new `notes` list ("unknown token --ds-x (ignored; from a newer DevStyle?)") instead of `issues`. An app on an older contract no longer warns whenever a newer app adds tokens. Bad values, missing tokens and a missing header are still issues.
- `ParsedProfile.notes` / `DSProfile.notes` added. `DSProfile` gains a public init with `notes` defaulting to `[]`. `loadProfile`'s built-in fallback carries the folder copy's notes along.
- Tests updated (web 17, Swift 18, both pass; `check.mjs --check` OK). The profiles are unchanged, so `profiles-history.json` needs no new entry. Version 1.0.4.

| # | Issue | Fix |
|---|---|---|
| 1 | An app on an older contract reports every token a newer DevStyle adds as a config problem | Unknown tokens go to the new `notes` list (web and Swift), not `issues` |

## 2026-11-28 15:00 — 1.0.5: shared app UI; DevNotes, mdview and pdf-markup work the same as DevTex 1.0.10

**Prompt:** "implement the same profile structure, View menu etc for all the others apps so they work the same as DevTex"

**Output:** DevStyleKit 1.0.5 adds the shared app UI: `DSStyleProfileMenu`, `DSStyleSettingsSection`, `devStyle(_:requested:)` and the `DevStyleStore` choice helpers. DevNotes 1.0.34, mdview 1.0.37 and pdf-markup 1.0.5 use it. Details are in each app's Update file and in this repo's Update001.md.

| # | Issue | Fix |
|---|---|---|
| 1 | Only DevTex had the combined Style Profile list, and the logic lived inside DevTex | It's in DevStyleKit 1.0.5, and the three Swift apps use it |
| 2 | mdview and pdf-markup didn't use DevStyle | Both adopt it: profile CSS in their web views, App Group entitlement, menu and Settings |
**Final summary (rollout to the other apps)**

DevNotes, mdview and pdf-markup now handle style profiles the same way as DevTex 1.0.10. Each app is built, tested where it has tests, committed and pushed:

- **View ▸ Style Profile:** lists every profile, light and dark together in one list, including custom ones, with the one showing checked.
- **Picking from the menu:** shows that profile in both light and dark mode, and the window takes the profile's appearance.
- **Settings ▸ Style:** keeps the Follow shared style switch and separate Light and Dark profiles.

The shared logic and UI went into DevStyleKit 1.0.5 (devstyle `8fc705e`, tag `1.0.5`) so the three Swift apps can't drift apart.

| App | Version | Commit | What changed |
|---|---|---|---|
| devstyle | 1.0.5 | `8fc705e` | DevStyleKit gets the combined menu, the Settings section, picking one profile for both modes, and the window-appearance rule. 5 new tests (23 total). README "Choosing a profile" section. |
| DevNotes | 1.0.34 | `d34aa6d` | It already used DevStyle; its 4-family menu is now the combined list, and it uses the shared Settings section. A dark profile picked while Theme is Light now gets a dark window. |
| mdview | 1.0.37 | `ba2e77f` | New to DevStyle. The preview, editor and Outline/Find sidebars take profile colours, and the preview takes profile fonts. highlight.js uses the profile's syntax colours. Print/PDF keeps its light look. Adds the App Group entitlement, View ▸ Style Profile and Settings ▸ Style. |
| pdf-markup | 1.0.5 | `12ebb1d` | New to DevStyle. The toolbar, page area, shadows and dialogs take the profile, and dark profiles dim the PDF pages. Adds the macOS App Group entitlement, View ▸ Style Profile and a new Settings window. iOS gets a Style Profile button with the built-in profiles. |

- **Checks:**
  - macOS builds pass for all three apps. iOS builds pass for DevNotes and pdf-markup; mdview has no iOS app.
  - Tests: DevNotes 90, pdf-markup core 32 and web 71, DevStyleKit 23. mdview has no test target. One pdf-markup web test failed at first because a CSS comment contained a URL; I fixed it and the rerun passed.
  - I loaded the mdview preview, the mdview editor and pdf-markup's stylesheet in headless WebKit with Paper Dark, Solarized Light and High Contrast Light. Each showed that profile's colours, and with no profile each kept its old look.
  - The signed mdview and pdf-markup builds carry the App Group entitlement.
- **Not checked:** I didn't launch any of the apps, so nobody has seen the new menus yet. SwiftLint and SwiftFormat aren't installed here. The new versions aren't deployed or released.
- **Logs:** each app has a new Update file, logged and stamped Built: DevNotes Update027, mdview Update018, pdf-markup Update001. The older audit-fix Drafts (DevNotes Update025, mdview Update017, pdf-markup Update000) are untouched and are still the Drafts `/dev-nextupdate` will pick next in those apps.
- **Your call:** mdview's preview now uses the profile's prose font. With Default that's Charter, a serif, instead of the system sans. Custom CSS in Settings can still override it.

## 2026-11-28 15:20 — update, deploy and release (Claude Opus 5.5)

**Prompt:** "update, deploy, and release all of them". I read "update" as the README step. Each README was already updated in its code commit, and a check found no stale lines, so no README changed.

**Final summary**

All four projects are released on GitHub, and the three apps are deployed as notarized DMGs. The one gap is the DevNotes iOS install: it built, but Gp15 wasn't connected.

| Project | Release | Deploy |
|---|---|---|
| devstyle | [1.0.5](https://github.com/jsglazer/devstyle/releases/tag/1.0.5): Swift package and web package, no binary | Nothing to deploy (platform Other) |
| DevNotes | [1.0.34](https://github.com/jsglazer/DevNotes/releases/tag/1.0.34) + `DevNotes-1.0.34.dmg` | `~/Desktop/DevNotes-1.0.34.dmg` via `MakeDMG.sh`. iOS: built, not installed (see below) |
| mdview | [1.0.37](https://github.com/jsglazer/mdviewer/releases/tag/1.0.37) + `mdview-1.0.37.dmg` | `~/Desktop/mdview-1.0.37.dmg` via `MakeDMG.sh` |
| pdf-markup | [1.0.5](https://github.com/jsglazer/pdf-markup/releases/tag/1.0.5) + `PDF-Markup-1.0.5.dmg` | `dist/PDF-Markup-1.0.5.dmg` via its own `scripts/make-dmg.sh`. It has no iOS deploy script |

- **Gatekeeper:** each DMG and the app inside it passed before release (Notarized Developer ID, stapled). I downloaded each back from GitHub and marked it as a browser download; all three passed, and each is identical to the local build. I saved the gate as `~/.claude/scripts/dmg-gate.sh`.
- **App Group:** all three shipped apps carry the `PWGXN26URQ.com.jsglazer.devstyle` entitlement.
- **Release notes:** a short summary written for each release, the same style as DevTex 1.0.10. Each released from `main`. mdview's repo is `jsglazer/mdviewer`; its only other branch is a Dependabot branch.
- **DevNotes iOS:** `MakeiOSDeploy.sh` first stopped because three devices are paired. You picked Gp15. The Release build then succeeded, but install failed with "device 19991D13-5824-532E-AE03-1E40B37EA111 is not connected (shows 'unavailable')". To install, unlock Gp15 (connect it by USB if needed), then run `! cd ~/Dev/2-Projects/Apps/DevNotes && ./MakeiOSDeploy.sh --device 19991D13-5824-532E-AE03-1E40B37EA111`. The build is already done.
- **Not installed:** none of the new DMGs is installed in /Applications. `/upgrade` will install them, or you can open the DMGs.
- **Dev files:** `LastShipCheck: 2026-11-28` is set in the DevNotes, mdview and pdf-markup Dev files.

## 2026-12-16 18:59 — 1.0.7: one definition of contrast rules and valid colors (Claude Opus 5.5)

**Prompt:** "yes" (to a small devstyle 1.0.7 release, asked for while planning the dev-style manager app)

| # | Issue | Fix |
|---|---|---|
| 1 | The contrast rules existed only inside `scripts/check.mjs`, so an app would need its own copy | Moved to `contrast` in `tokens.json`; the checker reads it, and DevStyleKit gets `DSGenerated.contrastRules`, `DSColor.contrast(with:)` and `DSContrast.problems(in:)` |
| 2 | DevStyleKit and the checker disagreed on some colors, e.g. `rgba(0, 0, 0, 1.0)` and `rgb(300, 0, 0)` | One `colorPattern` in `tokens.json`, used by the checker, the web package and DevStyleKit; `fixtures/colors.json` is tested by all three |
| 3 | Token descriptions weren't available in Swift | `DSTokenSpec.description` (defaults to empty, so existing code still compiles) |

**Final summary**

devstyle 1.0.7 puts the contrast rules and the color format in `tokens.json`, so the checker, the web package and DevStyleKit all apply the same rules. No token or built-in profile changed, so existing apps look the same and don't need an update. Tests: Swift 26, web 18, and the checker passes on all 8 profiles.

## 2026-12-22 — 1.0.8: `path` token (Claude Opus 5.6)

**Prompt:** "yes please add the path token to the 3 apps, bump, commit, push, update README, and install on this computer"

| # | Issue | Fix |
|---|---|---|
| 1 | DevFiles' folder path could only be coloured with `muted`, which also colours other text | Contract 1.2.0 adds the `path` colour, equal to `muted` in all 8 built-ins, with a 3:1 contrast rule on `bg` |
| 2 | The upgrade tests rebuilt the 1.0.2 profiles by removing only the heading tokens, so they failed with the new token | They remove `path` too; the Swift test also covers a 1.0.3 copy |

Tests: Swift 26, web 18, and the checker passes on all 8 profiles. Hashes recorded for 1.0.8, so unedited copies of the built-ins upgrade by themselves. The token was added with `~/.claude/scripts/devstyle-add-token.py`. The session's full summary is in the project's Update002.md.

## 2026-12-23 — 1.0.9: `heading-bg` token (Claude Opus 5.6)

**Prompt:** "please assign it to a new/different token so I can change it separately from the selection color" (the background of DevFiles' sidebar headings)

| # | Issue | Fix |
|---|---|---|
| 1 | DevFiles' section headings could only be coloured with `selection`, which also colours selected items and text | Contract 1.3.0 adds the `heading-bg` colour, equal to `selection` in all 8 built-ins. It has no contrast rule, as `selection` has none |

Tests: Swift 26, web 18, and the checker passes on all 8 profiles. Hashes recorded for 1.0.9, so unedited copies of the built-ins upgrade by themselves. The session's full summary is in DevFiles' Update004.md.

### Final summary (as presented)

The heading background now has its own DevStyle color, **`heading-bg`**, separate from `selection`. It's built and pushed but **not installed yet**, and you need both updated apps to use it.

| Project | Version | Change |
|---|---|---|
| devstyle | 1.0.9 (tagged) | New `heading-bg` color, equal to `selection` in the built-in profiles |
| DevStyle app | 1.0.3 | `heading-bg` in the color list, and a sample heading in the preview |
| DevFiles | 1.0.7 | Sidebar headings use `heading-bg` |

**Once both are installed:** open **Default Copy Dark** in DevStyle, change `heading-bg` and save. The headings stay green until then, because a profile without the new color uses its `selection`.

The column labels in DevFiles' command list use `heading-bg` too, so they still match the sidebar headings. Selected files stay on `selection`.

All tests pass in the three projects. I haven't looked at the new sample heading in DevStyle or tried a color change between the two apps.

To install, I'd first notarize DevStyle, like the copy you have now. DevStyle is open, so save any edits there first.

Want me to quit DevStyle and DevFiles and replace both in /Applications with DevStyle 1.0.3 and DevFiles 1.0.7?


### Releases, 2026-12-23 15:44

**Prompt:** "push all the new releases please"

DevFiles 1.0.7 and DevStyle 1.0.3 were released from `main`, and devstyle 1.0.9 from its tag, with short notes written for each. Both DMGs passed Gatekeeper before the upload and after downloading them again, and the downloads are identical to the local files.

### Final summary (as presented)

All three new versions are released on GitHub:

| Project | Release | Download |
|---|---|---|
| DevFiles | [1.0.7](https://github.com/jsglazer/dev-files/releases/tag/1.0.7) | Notarized DMG |
| DevStyle app | [1.0.3](https://github.com/jsglazer/dev-style/releases/tag/1.0.3) | Notarized DMG |
| devstyle (shared colors) | [1.0.9](https://github.com/jsglazer/devstyle/releases/tag/1.0.9) | None, it's a code package |

I downloaded both DMGs again from GitHub. They pass Gatekeeper and are identical to the ones installed on this Mac.

Two versions never got a release of their own: DevFiles 1.0.6 and devstyle 1.0.8. The new release notes cover their changes.
