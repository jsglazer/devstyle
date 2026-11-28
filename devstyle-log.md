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
