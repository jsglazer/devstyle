export const CONTRACT_VERSION = "1.3.0";
/** The one definition of a valid colour value (tokens.json); match case-insensitively. */
export const COLOR_PATTERN = "^(?:#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})|rgb\\(\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*\\)|rgba\\(\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:0|1(?:\\.0+)?|0?\\.\\d+)\\s*\\))$";
export const TOKENS = [
    {
        "name": "bg",
        "group": "surface",
        "type": "color"
    },
    {
        "name": "panel",
        "group": "surface",
        "type": "color"
    },
    {
        "name": "raised",
        "group": "surface",
        "type": "color"
    },
    {
        "name": "border",
        "group": "surface",
        "type": "color"
    },
    {
        "name": "overlay",
        "group": "surface",
        "type": "color"
    },
    {
        "name": "heading-bg",
        "group": "surface",
        "type": "color"
    },
    {
        "name": "fg",
        "group": "text",
        "type": "color"
    },
    {
        "name": "muted",
        "group": "text",
        "type": "color"
    },
    {
        "name": "path",
        "group": "text",
        "type": "color"
    },
    {
        "name": "fg-on-accent",
        "group": "text",
        "type": "color"
    },
    {
        "name": "accent",
        "group": "accent",
        "type": "color"
    },
    {
        "name": "accent-soft",
        "group": "accent",
        "type": "color"
    },
    {
        "name": "focus-ring",
        "group": "accent",
        "type": "color"
    },
    {
        "name": "link",
        "group": "accent",
        "type": "color"
    },
    {
        "name": "error",
        "group": "status",
        "type": "color"
    },
    {
        "name": "warning",
        "group": "status",
        "type": "color"
    },
    {
        "name": "success",
        "group": "status",
        "type": "color"
    },
    {
        "name": "info",
        "group": "status",
        "type": "color"
    },
    {
        "name": "editor-bg",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "editor-fg",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "gutter-bg",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "gutter-fg",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "cursor",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "selection",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "active-line",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "matching-bracket",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "selection-match",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "search-match",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "search-current",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "broken",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "pair-highlight",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "sync",
        "group": "editing",
        "type": "color"
    },
    {
        "name": "syn-heading",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-heading-1",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-heading-2",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-heading-3",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-heading-4",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-heading-5",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-heading-6",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-keyword",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-env",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-math",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-number",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-atom",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-comment",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-code",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-quote",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-link",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-bracket",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-meta",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "syn-error",
        "group": "syntax",
        "type": "color"
    },
    {
        "name": "ui-font",
        "group": "type",
        "type": "font"
    },
    {
        "name": "ui-size",
        "group": "type",
        "type": "px"
    },
    {
        "name": "mono-font",
        "group": "type",
        "type": "font"
    },
    {
        "name": "mono-size",
        "group": "type",
        "type": "px"
    },
    {
        "name": "mono-line-height",
        "group": "type",
        "type": "number"
    },
    {
        "name": "prose-font",
        "group": "type",
        "type": "font"
    },
    {
        "name": "prose-size",
        "group": "type",
        "type": "px"
    },
    {
        "name": "prose-line-height",
        "group": "type",
        "type": "number"
    },
    {
        "name": "heading-font",
        "group": "type",
        "type": "font"
    },
    {
        "name": "radius",
        "group": "shape",
        "type": "px"
    },
    {
        "name": "radius-small",
        "group": "shape",
        "type": "px"
    },
    {
        "name": "space",
        "group": "shape",
        "type": "px"
    },
    {
        "name": "shadow",
        "group": "shape",
        "type": "shadow"
    },
    {
        "name": "page-bg",
        "group": "page",
        "type": "color"
    },
    {
        "name": "page-shadow",
        "group": "page",
        "type": "shadow"
    },
    {
        "name": "page-filter",
        "group": "page",
        "type": "filter"
    }
];
/** Built-in profiles, keyed by id, as CSS text. */
export const BUILTIN_PROFILES = {
    "default-dark": "/* devstyle: name=\"Default Dark\" appearance=dark pair=default-light */\n/* Default: neutral Apple greys with an indigo accent (taken from DevTex 1.0.4). */\n:root {\n  color-scheme: dark;\n\n  /* surface */\n  --ds-bg: #1e1e20;\n  --ds-panel: #2a2a2d;\n  --ds-raised: #323236;\n  --ds-border: #3a3a3c;\n  --ds-overlay: rgba(0, 0, 0, 0.5);\n  --ds-heading-bg: rgba(143, 155, 255, 0.28);\n\n  /* text */\n  --ds-fg: #e8e8ed;\n  --ds-muted: #98989d;\n  --ds-path: #98989d;\n  --ds-fg-on-accent: #10121f;\n\n  /* accent */\n  --ds-accent: #8f9bff;\n  --ds-accent-soft: rgba(143, 155, 255, 0.14);\n  --ds-focus-ring: rgba(143, 155, 255, 0.45);\n  --ds-link: #a5afff;\n\n  /* status */\n  --ds-error: #ff6b5e;\n  --ds-warning: #ffb340;\n  --ds-success: #5fd068;\n  --ds-info: #5ac8fa;\n\n  /* editing */\n  --ds-editor-bg: #1e1e20;\n  --ds-editor-fg: #e8e8ed;\n  --ds-gutter-bg: #232326;\n  --ds-gutter-fg: #6e6e73;\n  --ds-cursor: #e8e8ed;\n  --ds-selection: rgba(143, 155, 255, 0.28);\n  --ds-active-line: rgba(160, 160, 220, 0.08);\n  --ds-matching-bracket: rgba(80, 200, 120, 0.35);\n  --ds-selection-match: rgba(255, 210, 0, 0.18);\n  --ds-search-match: rgba(255, 210, 0, 0.28);\n  --ds-search-current: rgba(255, 150, 0, 0.5);\n  --ds-broken: rgba(255, 80, 80, 0.35);\n  --ds-pair-highlight: rgba(80, 160, 255, 0.28);\n  --ds-sync: rgba(255, 200, 0, 0.25);\n\n  /* syntax */\n  --ds-syn-heading: #7dd3fc;\n  --ds-syn-heading-1: #ef6b63;\n  --ds-syn-heading-2: #f0904a;\n  --ds-syn-heading-3: #e3c043;\n  --ds-syn-heading-4: #9cc251;\n  --ds-syn-heading-5: #4cc3d0;\n  --ds-syn-heading-6: #b197f5;\n  --ds-syn-keyword: #c4b5fd;\n  --ds-syn-env: #7dd3fc;\n  --ds-syn-math: #6ee7b7;\n  --ds-syn-number: #fca5a5;\n  --ds-syn-atom: #fcd34d;\n  --ds-syn-comment: #8e8e93;\n  --ds-syn-code: #fdba74;\n  --ds-syn-quote: #a1a1aa;\n  --ds-syn-link: #a5afff;\n  --ds-syn-bracket: #94a3b8;\n  --ds-syn-meta: #f9a8d4;\n  --ds-syn-error: #f87171;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 13px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 14px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 16px;\n  --ds-prose-line-height: 1.55;\n  --ds-heading-font: -apple-system, BlinkMacSystemFont, sans-serif;\n\n  /* shape */\n  --ds-radius: 5px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);\n\n  /* page */\n  --ds-page-bg: #161618;\n  --ds-page-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);\n  --ds-page-filter: none;\n}\n",
    "default-light": "/* devstyle: name=\"Default Light\" appearance=light pair=default-dark */\n/* Default: neutral Apple greys with an indigo accent (taken from DevTex 1.0.4). */\n:root {\n  color-scheme: light;\n\n  /* surface */\n  --ds-bg: #fbfbfd;\n  --ds-panel: #f2f2f5;\n  --ds-raised: #ffffff;\n  --ds-border: #d2d2d7;\n  --ds-overlay: rgba(0, 0, 0, 0.3);\n  --ds-heading-bg: rgba(58, 70, 160, 0.2);\n\n  /* text */\n  --ds-fg: #1d1d1f;\n  --ds-muted: #6e6e73;\n  --ds-path: #6e6e73;\n  --ds-fg-on-accent: #ffffff;\n\n  /* accent */\n  --ds-accent: #3a46a0;\n  --ds-accent-soft: rgba(58, 70, 160, 0.1);\n  --ds-focus-ring: rgba(58, 70, 160, 0.4);\n  --ds-link: #3a46a0;\n\n  /* status */\n  --ds-error: #c0392b;\n  --ds-warning: #b26a00;\n  --ds-success: #2e7d32;\n  --ds-info: #0369a1;\n\n  /* editing */\n  --ds-editor-bg: #fbfbfd;\n  --ds-editor-fg: #1d1d1f;\n  --ds-gutter-bg: #f2f2f5;\n  --ds-gutter-fg: #7c7c82;\n  --ds-cursor: #1d1d1f;\n  --ds-selection: rgba(58, 70, 160, 0.2);\n  --ds-active-line: rgba(120, 120, 180, 0.1);\n  --ds-matching-bracket: rgba(80, 200, 120, 0.35);\n  --ds-selection-match: rgba(255, 210, 0, 0.25);\n  --ds-search-match: rgba(255, 210, 0, 0.35);\n  --ds-search-current: rgba(255, 150, 0, 0.55);\n  --ds-broken: rgba(230, 60, 60, 0.35);\n  --ds-pair-highlight: rgba(80, 160, 255, 0.25);\n  --ds-sync: rgba(255, 200, 0, 0.35);\n\n  /* syntax */\n  --ds-syn-heading: #0369a1;\n  --ds-syn-heading-1: #c0392b;\n  --ds-syn-heading-2: #c2570c;\n  --ds-syn-heading-3: #9a6b00;\n  --ds-syn-heading-4: #4d7c0f;\n  --ds-syn-heading-5: #0e7490;\n  --ds-syn-heading-6: #6d28d9;\n  --ds-syn-keyword: #7c3aed;\n  --ds-syn-env: #0369a1;\n  --ds-syn-math: #047857;\n  --ds-syn-number: #b91c1c;\n  --ds-syn-atom: #b45309;\n  --ds-syn-comment: #6b7280;\n  --ds-syn-code: #953800;\n  --ds-syn-quote: #57606a;\n  --ds-syn-link: #3a46a0;\n  --ds-syn-bracket: #475569;\n  --ds-syn-meta: #be185d;\n  --ds-syn-error: #dc2626;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 13px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 14px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 16px;\n  --ds-prose-line-height: 1.55;\n  --ds-heading-font: -apple-system, BlinkMacSystemFont, sans-serif;\n\n  /* shape */\n  --ds-radius: 5px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 10px 40px rgba(0, 0, 0, 0.35);\n\n  /* page */\n  --ds-page-bg: #e9e9ec;\n  --ds-page-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);\n  --ds-page-filter: none;\n}\n",
    "high-contrast-dark": "/* devstyle: name=\"High Contrast Dark\" appearance=dark pair=high-contrast-light */\n/* High Contrast: white on black, yellow accent, strong borders and highlights, larger text. */\n:root {\n  color-scheme: dark;\n\n  /* surface */\n  --ds-bg: #000000;\n  --ds-panel: #111111;\n  --ds-raised: #000000;\n  --ds-border: #ffffff;\n  --ds-overlay: rgba(0, 0, 0, 0.75);\n  --ds-heading-bg: rgba(255, 212, 0, 0.35);\n\n  /* text */\n  --ds-fg: #ffffff;\n  --ds-muted: #d0d0d0;\n  --ds-path: #d0d0d0;\n  --ds-fg-on-accent: #000000;\n\n  /* accent */\n  --ds-accent: #ffd400;\n  --ds-accent-soft: rgba(255, 212, 0, 0.2);\n  --ds-focus-ring: #ffd400;\n  --ds-link: #6cf0ff;\n\n  /* status */\n  --ds-error: #ff6060;\n  --ds-warning: #ffd400;\n  --ds-success: #5cff7a;\n  --ds-info: #6cf0ff;\n\n  /* editing */\n  --ds-editor-bg: #000000;\n  --ds-editor-fg: #ffffff;\n  --ds-gutter-bg: #111111;\n  --ds-gutter-fg: #d0d0d0;\n  --ds-cursor: #ffd400;\n  --ds-selection: rgba(255, 212, 0, 0.35);\n  --ds-active-line: rgba(255, 255, 255, 0.1);\n  --ds-matching-bracket: rgba(0, 255, 120, 0.45);\n  --ds-selection-match: rgba(108, 240, 255, 0.3);\n  --ds-search-match: rgba(255, 212, 0, 0.4);\n  --ds-search-current: rgba(255, 140, 0, 0.7);\n  --ds-broken: rgba(255, 60, 60, 0.5);\n  --ds-pair-highlight: rgba(108, 240, 255, 0.3);\n  --ds-sync: rgba(255, 212, 0, 0.45);\n\n  /* syntax */\n  --ds-syn-heading: #6cf0ff;\n  --ds-syn-heading-1: #ff8a80;\n  --ds-syn-heading-2: #ffb74d;\n  --ds-syn-heading-3: #ffee58;\n  --ds-syn-heading-4: #b9f6ca;\n  --ds-syn-heading-5: #6cf0ff;\n  --ds-syn-heading-6: #e1bee7;\n  --ds-syn-keyword: #e0b0ff;\n  --ds-syn-env: #6cf0ff;\n  --ds-syn-math: #5cff7a;\n  --ds-syn-number: #ff9a9a;\n  --ds-syn-atom: #ffd400;\n  --ds-syn-comment: #c0c0c0;\n  --ds-syn-code: #ffb870;\n  --ds-syn-quote: #e0e0e0;\n  --ds-syn-link: #6cf0ff;\n  --ds-syn-bracket: #ffffff;\n  --ds-syn-meta: #ff9ad0;\n  --ds-syn-error: #ff6060;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 14px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 15px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 17px;\n  --ds-prose-line-height: 1.55;\n  --ds-heading-font: -apple-system, BlinkMacSystemFont, sans-serif;\n\n  /* shape */\n  --ds-radius: 5px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 0 0 2px #ffffff;\n\n  /* page */\n  --ds-page-bg: #000000;\n  --ds-page-shadow: 0 0 0 1px #ffffff;\n  --ds-page-filter: none;\n}\n",
    "high-contrast-light": "/* devstyle: name=\"High Contrast Light\" appearance=light pair=high-contrast-dark */\n/* High Contrast: pure black on white, strong borders and highlights, larger text. */\n:root {\n  color-scheme: light;\n\n  /* surface */\n  --ds-bg: #ffffff;\n  --ds-panel: #f0f0f0;\n  --ds-raised: #ffffff;\n  --ds-border: #000000;\n  --ds-overlay: rgba(0, 0, 0, 0.55);\n  --ds-heading-bg: rgba(0, 51, 204, 0.3);\n\n  /* text */\n  --ds-fg: #000000;\n  --ds-muted: #333333;\n  --ds-path: #333333;\n  --ds-fg-on-accent: #ffffff;\n\n  /* accent */\n  --ds-accent: #0033cc;\n  --ds-accent-soft: rgba(0, 51, 204, 0.15);\n  --ds-focus-ring: #0033cc;\n  --ds-link: #0033cc;\n\n  /* status */\n  --ds-error: #b00000;\n  --ds-warning: #7a4a00;\n  --ds-success: #006400;\n  --ds-info: #003d80;\n\n  /* editing */\n  --ds-editor-bg: #ffffff;\n  --ds-editor-fg: #000000;\n  --ds-gutter-bg: #f0f0f0;\n  --ds-gutter-fg: #333333;\n  --ds-cursor: #000000;\n  --ds-selection: rgba(0, 51, 204, 0.3);\n  --ds-active-line: rgba(0, 0, 0, 0.07);\n  --ds-matching-bracket: rgba(0, 160, 60, 0.45);\n  --ds-selection-match: rgba(255, 200, 0, 0.45);\n  --ds-search-match: rgba(255, 200, 0, 0.55);\n  --ds-search-current: rgba(255, 120, 0, 0.75);\n  --ds-broken: rgba(220, 0, 0, 0.4);\n  --ds-pair-highlight: rgba(0, 100, 255, 0.3);\n  --ds-sync: rgba(255, 200, 0, 0.55);\n\n  /* syntax */\n  --ds-syn-heading: #00008b;\n  --ds-syn-heading-1: #8b0000;\n  --ds-syn-heading-2: #a33d00;\n  --ds-syn-heading-3: #6b5000;\n  --ds-syn-heading-4: #1b5e20;\n  --ds-syn-heading-5: #004d61;\n  --ds-syn-heading-6: #4a148c;\n  --ds-syn-keyword: #5a00a0;\n  --ds-syn-env: #00008b;\n  --ds-syn-math: #005a00;\n  --ds-syn-number: #8b0000;\n  --ds-syn-atom: #7a4a00;\n  --ds-syn-comment: #404040;\n  --ds-syn-code: #7a2e00;\n  --ds-syn-quote: #333333;\n  --ds-syn-link: #0033cc;\n  --ds-syn-bracket: #000000;\n  --ds-syn-meta: #8b004a;\n  --ds-syn-error: #c00000;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 14px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 15px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 17px;\n  --ds-prose-line-height: 1.55;\n  --ds-heading-font: -apple-system, BlinkMacSystemFont, sans-serif;\n\n  /* shape */\n  --ds-radius: 5px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 0 0 2px #000000;\n\n  /* page */\n  --ds-page-bg: #d0d0d0;\n  --ds-page-shadow: 0 0 0 1px #000000;\n  --ds-page-filter: none;\n}\n",
    "paper-dark": "/* devstyle: name=\"Paper Dark\" appearance=dark pair=paper-light */\n/* Paper: warm dark brown, amber accent, serif headings. */\n:root {\n  color-scheme: dark;\n\n  /* surface */\n  --ds-bg: #22201c;\n  --ds-panel: #2b2823;\n  --ds-raised: #33302a;\n  --ds-border: #45403a;\n  --ds-overlay: rgba(0, 0, 0, 0.5);\n  --ds-heading-bg: rgba(211, 154, 94, 0.25);\n\n  /* text */\n  --ds-fg: #e8e0d0;\n  --ds-muted: #a89c88;\n  --ds-path: #a89c88;\n  --ds-fg-on-accent: #22201c;\n\n  /* accent */\n  --ds-accent: #d39a5e;\n  --ds-accent-soft: rgba(211, 154, 94, 0.14);\n  --ds-focus-ring: rgba(211, 154, 94, 0.45);\n  --ds-link: #e0ad75;\n\n  /* status */\n  --ds-error: #e8775f;\n  --ds-warning: #e0a84a;\n  --ds-success: #9cc069;\n  --ds-info: #7fb3cf;\n\n  /* editing */\n  --ds-editor-bg: #22201c;\n  --ds-editor-fg: #e8e0d0;\n  --ds-gutter-bg: #262420;\n  --ds-gutter-fg: #7a7062;\n  --ds-cursor: #e8e0d0;\n  --ds-selection: rgba(211, 154, 94, 0.25);\n  --ds-active-line: rgba(211, 180, 130, 0.07);\n  --ds-matching-bracket: rgba(80, 200, 120, 0.35);\n  --ds-selection-match: rgba(255, 210, 0, 0.18);\n  --ds-search-match: rgba(255, 210, 0, 0.28);\n  --ds-search-current: rgba(255, 150, 0, 0.5);\n  --ds-broken: rgba(255, 80, 80, 0.35);\n  --ds-pair-highlight: rgba(80, 160, 255, 0.28);\n  --ds-sync: rgba(255, 200, 0, 0.25);\n\n  /* syntax */\n  --ds-syn-heading: #e0ad75;\n  --ds-syn-heading-1: #e0ad75;\n  --ds-syn-heading-2: #e6b981;\n  --ds-syn-heading-3: #d9c27a;\n  --ds-syn-heading-4: #a9c27a;\n  --ds-syn-heading-5: #84bfc4;\n  --ds-syn-heading-6: #c3a6db;\n  --ds-syn-keyword: #c3a6e0;\n  --ds-syn-env: #7fb3cf;\n  --ds-syn-math: #9cc069;\n  --ds-syn-number: #e8977f;\n  --ds-syn-atom: #e0b85a;\n  --ds-syn-comment: #8a7f6e;\n  --ds-syn-code: #e0ad75;\n  --ds-syn-quote: #b0a590;\n  --ds-syn-link: #e0ad75;\n  --ds-syn-bracket: #a89c88;\n  --ds-syn-meta: #e091b8;\n  --ds-syn-error: #e8775f;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 13px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 14px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 17px;\n  --ds-prose-line-height: 1.6;\n  --ds-heading-font: 'Iowan Old Style', Charter, Georgia, serif;\n\n  /* shape */\n  --ds-radius: 4px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);\n\n  /* page */\n  --ds-page-bg: #1a1815;\n  --ds-page-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);\n  --ds-page-filter: brightness(0.9) sepia(0.15);\n}\n",
    "paper-light": "/* devstyle: name=\"Paper Light\" appearance=light pair=paper-dark */\n/* Paper: warm cream pages, sepia accent, serif headings. */\n:root {\n  color-scheme: light;\n\n  /* surface */\n  --ds-bg: #f7f3e8;\n  --ds-panel: #efe9d9;\n  --ds-raised: #fbf8f0;\n  --ds-border: #d9cfb8;\n  --ds-overlay: rgba(60, 45, 20, 0.3);\n  --ds-heading-bg: rgba(138, 75, 31, 0.18);\n\n  /* text */\n  --ds-fg: #2b2622;\n  --ds-muted: #7a6f60;\n  --ds-path: #7a6f60;\n  --ds-fg-on-accent: #fbf8f0;\n\n  /* accent */\n  --ds-accent: #8a4b1f;\n  --ds-accent-soft: rgba(138, 75, 31, 0.1);\n  --ds-focus-ring: rgba(138, 75, 31, 0.4);\n  --ds-link: #8a4b1f;\n\n  /* status */\n  --ds-error: #b03a2e;\n  --ds-warning: #a0630a;\n  --ds-success: #4e7a2c;\n  --ds-info: #2f6a8a;\n\n  /* editing */\n  --ds-editor-bg: #f7f3e8;\n  --ds-editor-fg: #2b2622;\n  --ds-gutter-bg: #efe9d9;\n  --ds-gutter-fg: #857a65;\n  --ds-cursor: #2b2622;\n  --ds-selection: rgba(138, 75, 31, 0.18);\n  --ds-active-line: rgba(138, 110, 60, 0.08);\n  --ds-matching-bracket: rgba(80, 200, 120, 0.35);\n  --ds-selection-match: rgba(255, 210, 0, 0.25);\n  --ds-search-match: rgba(255, 210, 0, 0.35);\n  --ds-search-current: rgba(255, 150, 0, 0.55);\n  --ds-broken: rgba(230, 60, 60, 0.35);\n  --ds-pair-highlight: rgba(70, 120, 160, 0.2);\n  --ds-sync: rgba(255, 200, 0, 0.35);\n\n  /* syntax */\n  --ds-syn-heading: #7a3e12;\n  --ds-syn-heading-1: #7a3e12;\n  --ds-syn-heading-2: #8c4a14;\n  --ds-syn-heading-3: #7a5a10;\n  --ds-syn-heading-4: #4f6b1d;\n  --ds-syn-heading-5: #2f5f6b;\n  --ds-syn-heading-6: #5b3f7a;\n  --ds-syn-keyword: #6b4c9a;\n  --ds-syn-env: #2f6a8a;\n  --ds-syn-math: #4e7a2c;\n  --ds-syn-number: #a33a2a;\n  --ds-syn-atom: #a0630a;\n  --ds-syn-comment: #958a76;\n  --ds-syn-code: #8a4b1f;\n  --ds-syn-quote: #6e6352;\n  --ds-syn-link: #8a4b1f;\n  --ds-syn-bracket: #6e6352;\n  --ds-syn-meta: #9a3b6a;\n  --ds-syn-error: #b03a2e;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 13px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 14px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 17px;\n  --ds-prose-line-height: 1.6;\n  --ds-heading-font: 'Iowan Old Style', Charter, Georgia, serif;\n\n  /* shape */\n  --ds-radius: 4px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 10px 40px rgba(60, 45, 20, 0.3);\n\n  /* page */\n  --ds-page-bg: #e6dfcc;\n  --ds-page-shadow: 0 1px 4px rgba(60, 45, 20, 0.35);\n  --ds-page-filter: none;\n}\n",
    "solarized-dark": "/* devstyle: name=\"Solarized Dark\" appearance=dark pair=solarized-light */\n/* Solarized (Ethan Schoonover's palette), dark variant. Text, accent and a few syntax colours are darkened or lightened slightly to pass the contrast check. */\n:root {\n  color-scheme: dark;\n\n  /* surface */\n  --ds-bg: #002b36;\n  --ds-panel: #073642;\n  --ds-raised: #073642;\n  --ds-border: #0d4a57;\n  --ds-overlay: rgba(0, 0, 0, 0.5);\n  --ds-heading-bg: rgba(38, 139, 210, 0.25);\n\n  /* text */\n  --ds-fg: #93a1a1;\n  --ds-muted: #657b83;\n  --ds-path: #657b83;\n  --ds-fg-on-accent: #002b36;\n\n  /* accent */\n  --ds-accent: #4aa3e3;\n  --ds-accent-soft: rgba(38, 139, 210, 0.12);\n  --ds-focus-ring: rgba(38, 139, 210, 0.45);\n  --ds-link: #4aa3e3;\n\n  /* status */\n  --ds-error: #dc322f;\n  --ds-warning: #b58900;\n  --ds-success: #859900;\n  --ds-info: #2aa198;\n\n  /* editing */\n  --ds-editor-bg: #002b36;\n  --ds-editor-fg: #839496;\n  --ds-gutter-bg: #073642;\n  --ds-gutter-fg: #7a9097;\n  --ds-cursor: #93a1a1;\n  --ds-selection: rgba(38, 139, 210, 0.25);\n  --ds-active-line: rgba(238, 232, 213, 0.05);\n  --ds-matching-bracket: rgba(133, 153, 0, 0.35);\n  --ds-selection-match: rgba(181, 137, 0, 0.22);\n  --ds-search-match: rgba(181, 137, 0, 0.32);\n  --ds-search-current: rgba(203, 75, 22, 0.5);\n  --ds-broken: rgba(220, 50, 47, 0.35);\n  --ds-pair-highlight: rgba(108, 113, 196, 0.25);\n  --ds-sync: rgba(181, 137, 0, 0.3);\n\n  /* syntax */\n  --ds-syn-heading: #268bd2;\n  --ds-syn-heading-1: #dc322f;\n  --ds-syn-heading-2: #cb4b16;\n  --ds-syn-heading-3: #b58900;\n  --ds-syn-heading-4: #859900;\n  --ds-syn-heading-5: #2aa198;\n  --ds-syn-heading-6: #6c71c4;\n  --ds-syn-keyword: #859900;\n  --ds-syn-env: #268bd2;\n  --ds-syn-math: #2aa198;\n  --ds-syn-number: #d33682;\n  --ds-syn-atom: #cb4b16;\n  --ds-syn-comment: #6f878e;\n  --ds-syn-code: #cb4b16;\n  --ds-syn-quote: #839496;\n  --ds-syn-link: #6c71c4;\n  --ds-syn-bracket: #839496;\n  --ds-syn-meta: #d33682;\n  --ds-syn-error: #dc322f;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 13px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 14px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 16px;\n  --ds-prose-line-height: 1.55;\n  --ds-heading-font: -apple-system, BlinkMacSystemFont, sans-serif;\n\n  /* shape */\n  --ds-radius: 5px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);\n\n  /* page */\n  --ds-page-bg: #00212b;\n  --ds-page-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);\n  --ds-page-filter: brightness(0.92);\n}\n",
    "solarized-light": "/* devstyle: name=\"Solarized Light\" appearance=light pair=solarized-dark */\n/* Solarized (Ethan Schoonover's palette), light variant. Text, accent and a few syntax colours are darkened or lightened slightly to pass the contrast check. */\n:root {\n  color-scheme: light;\n\n  /* surface */\n  --ds-bg: #fdf6e3;\n  --ds-panel: #eee8d5;\n  --ds-raised: #fdf6e3;\n  --ds-border: #d6cfb8;\n  --ds-overlay: rgba(0, 43, 54, 0.3);\n  --ds-heading-bg: rgba(38, 139, 210, 0.25);\n\n  /* text */\n  --ds-fg: #073642;\n  --ds-muted: #657b83;\n  --ds-path: #657b83;\n  --ds-fg-on-accent: #fdf6e3;\n\n  /* accent */\n  --ds-accent: #1a6aa3;\n  --ds-accent-soft: rgba(38, 139, 210, 0.12);\n  --ds-focus-ring: rgba(38, 139, 210, 0.45);\n  --ds-link: #1a6aa3;\n\n  /* status */\n  --ds-error: #dc322f;\n  --ds-warning: #b58900;\n  --ds-success: #859900;\n  --ds-info: #2aa198;\n\n  /* editing */\n  --ds-editor-bg: #fdf6e3;\n  --ds-editor-fg: #586e75;\n  --ds-gutter-bg: #eee8d5;\n  --ds-gutter-fg: #657b83;\n  --ds-cursor: #073642;\n  --ds-selection: rgba(38, 139, 210, 0.25);\n  --ds-active-line: rgba(7, 54, 66, 0.05);\n  --ds-matching-bracket: rgba(133, 153, 0, 0.35);\n  --ds-selection-match: rgba(181, 137, 0, 0.22);\n  --ds-search-match: rgba(181, 137, 0, 0.32);\n  --ds-search-current: rgba(203, 75, 22, 0.5);\n  --ds-broken: rgba(220, 50, 47, 0.35);\n  --ds-pair-highlight: rgba(108, 113, 196, 0.25);\n  --ds-sync: rgba(181, 137, 0, 0.3);\n\n  /* syntax */\n  --ds-syn-heading: #268bd2;\n  --ds-syn-heading-1: #dc322f;\n  --ds-syn-heading-2: #cb4b16;\n  --ds-syn-heading-3: #946f00;\n  --ds-syn-heading-4: #6c7c00;\n  --ds-syn-heading-5: #1f7f78;\n  --ds-syn-heading-6: #6c71c4;\n  --ds-syn-keyword: #5f6e00;\n  --ds-syn-env: #268bd2;\n  --ds-syn-math: #2aa198;\n  --ds-syn-number: #d33682;\n  --ds-syn-atom: #cb4b16;\n  --ds-syn-comment: #6f8389;\n  --ds-syn-code: #cb4b16;\n  --ds-syn-quote: #839496;\n  --ds-syn-link: #5b5fb0;\n  --ds-syn-bracket: #657b83;\n  --ds-syn-meta: #d33682;\n  --ds-syn-error: #dc322f;\n\n  /* type */\n  --ds-ui-font: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;\n  --ds-ui-size: 13px;\n  --ds-mono-font: 'SF Mono', Menlo, monospace;\n  --ds-mono-size: 14px;\n  --ds-mono-line-height: 1.5;\n  --ds-prose-font: Charter, 'Iowan Old Style', Georgia, serif;\n  --ds-prose-size: 16px;\n  --ds-prose-line-height: 1.55;\n  --ds-heading-font: -apple-system, BlinkMacSystemFont, sans-serif;\n\n  /* shape */\n  --ds-radius: 5px;\n  --ds-radius-small: 3px;\n  --ds-space: 8px;\n  --ds-shadow: 0 10px 40px rgba(0, 43, 54, 0.25);\n\n  /* page */\n  --ds-page-bg: #eee8d5;\n  --ds-page-shadow: 0 1px 4px rgba(0, 43, 54, 0.3);\n  --ds-page-filter: none;\n}\n"
};
/** SHA-256 (hex, of the UTF-8 text without trailing newlines) of older released versions of each built-in, for upgrading unedited copies. */
export const PREVIOUS_BUILTIN_HASHES = {
    "default-dark": [
        "2c698b41d3a2abc1ad4243f4e8b2a111f1619dd2887fd5d5a0f5fa8d392d7c41",
        "4bffab04d7f2381090472175149ef10278c766e79ec6b8e6d3bf1f02bfecc2bd",
        "4e4bd191547135c9185ca1f9f22106340b21471bc6321aec0aa8888094938f66"
    ],
    "default-light": [
        "87e234a19cb8b56904d43c17630b978781db3d2f49b25462642e49c7e854d3e5",
        "d33eb48c8ed592742874283d1b0b5d52938ef7c1fdf5d8e2bd01b8456e1aa8f8",
        "eac140a58224a863cf1570d7111cda55bcd89f12c2e88f8a6b28d69f45c05916"
    ],
    "high-contrast-dark": [
        "541ca8090bfe320a90ae1cc3992b7b464048ba1e73bd74df390406437947246f",
        "dc507298df1e5698fb4c4ae5aeef53072248961465ac671aeedf1b1bcf2ca155",
        "e0a4f1e6da1b6b2704fa229e182b834c42efef1187ea8e21c3305368e74dd3a1"
    ],
    "high-contrast-light": [
        "3f61abd79f190976403952d8921e3b674e059507d4e9c53947ea627d030700ae",
        "55c57561d73b7f80666ed27f99f6f3bfa4da9e6f5134d18df95924f368a80361",
        "66785f76f22172f74dcbb60461fceece8b72318109b8b5f8d1b977967563445c"
    ],
    "paper-dark": [
        "2c1d405e871240d748695432c3db82065e5d82571d98568999bfb6bde2f10ed5",
        "9c5685fa62701d7be4ec3aa7683e2e3dadb5cd3c181ba519a3986cef5ca31773",
        "f8f31e4de21fa6ec189dfa166957cf6ae8926259b3a57716fb1a1a9ffe209eed"
    ],
    "paper-light": [
        "2133f977d4cb89f7bc11e0fc92dd4c4413a93729f1370a1f711bf7b529c4d265",
        "b653f79193cfdd8369b61411f98a933e280ebefeade719462c7adef4286cbdf8",
        "d19dfb6fd55d5e7254a7cb0c9ad845d386a989d0c9d08dde1d3683d293cbb9ca"
    ],
    "solarized-dark": [
        "587ff4c8fa27abc68ff17820a7aca290954340303b12fb496fdd5499d7ef359e",
        "bbee6a21877b149ddba2ad0d3f14993df90afb9d60276d7d6283d2006d08db86",
        "e66175e848e3c73c1d3a92d588acd3a4b96240831d829b21b126078be77ab70f"
    ],
    "solarized-light": [
        "094d1dcb1979db9cb6caccd3038353214313be3e695393e2d5cc3ebafa83cb3d",
        "445e169a3f215fba46ca607385267dbd43df0d6c3367b58611bddb804657f837",
        "b0a9f3d02d87307c82be80e33399b79c1bd8c3e65c48e553bb771b84f3cbd68d"
    ]
};
