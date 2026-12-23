import type { TokenSpec } from './types.js';
export declare const CONTRACT_VERSION = "1.3.0";
/** The one definition of a valid colour value (tokens.json); match case-insensitively. */
export declare const COLOR_PATTERN = "^(?:#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})|rgb\\(\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*\\)|rgba\\(\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\s*,\\s*(?:0|1(?:\\.0+)?|0?\\.\\d+)\\s*\\))$";
export declare const TOKENS: readonly TokenSpec[];
/** Built-in profiles, keyed by id, as CSS text. */
export declare const BUILTIN_PROFILES: Readonly<Record<string, string>>;
/** SHA-256 (hex, of the UTF-8 text without trailing newlines) of older released versions of each built-in, for upgrading unedited copies. */
export declare const PREVIOUS_BUILTIN_HASHES: Readonly<Record<string, readonly string[]>>;
