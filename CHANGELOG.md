# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

Nothing yet.

## [0.2.0] — first public release

### Added

- Client plugin that hides the Infinite Gen 5 composer badge by injecting a
  single stylesheet rule, `.ig5-badge-wrap { display: none !important; }`.
- Cleanup on dispose, so disabling the plugin in the plugin manager restores
  the badge without a reload.
- Documentation in English and Chinese: `README.md` / `README.zh.md`, plus
  implementation notes in `docs/DETAIL.md` / `docs/DETAIL.zh.md`.
- Locale metadata for the plugin list (`locale/en.json`, `locale/zh.json`)
  and a self-drawn icon (`icon.svg`).
- Public source repository at
  https://github.com/laurence8023/dsh-ig5-badge-hider, declared through the
  `repository` field.

### Notes

- `0.1.0` was an internal build made while developing this plugin. It was
  never published, which is why the first public release is `0.2.0` rather
  than `0.1.0`.
- The published tarball is the complete source — there is no build step, so
  what ships is what runs. The public repository holds the same files.
