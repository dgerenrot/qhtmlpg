# Changelog

## [2.0.0] - 2026-12-24

### Breaking changes

- Require Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`. Node.js 18 and 20 are no longer supported; both are end-of-life and no longer receive upstream security updates. Upgrade to a currently supported Node.js release.
- Show a clear error with the supported Node.js range when starting on an unsupported version.

### Dependencies

- Upgrade `nopt` to 10.0.1.
