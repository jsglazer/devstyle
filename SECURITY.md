# Security Policy

## Supported versions

Only the latest released version of DevStyle receives fixes. Please update to the newest release before reporting an issue.

## Reporting a vulnerability

Please report security issues privately rather than opening a public issue:

- Use GitHub's **"Report a vulnerability"** button (Security tab → Privately report a vulnerability): <https://github.com/jsglazer/devstyle/security/advisories/new>
- or open a regular issue **without** sensitive details and ask for a private channel.

Please include reproduction steps and the version you are running (see the release tag). We aim to acknowledge reports within 14 days and to release a fix in a subsequent version.

## Scope

DevStyle is a set of shared style tokens and profiles, with a web package and a Swift package that apps embed. Report anything that could let a style profile execute code, load remote content, or break out of the styling it is meant to control.
