# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

(Node.js support requirements have sometimes increased in minor or patch releases.)

Entries are drafted with LLM assistance via [Chagent](https://github.com/kitschpatrol/chagent).

## [1.1.7] - 2027-01-02

### Added

- Add a `/rsbuild` plugin for Rsbuild `^1.0.1 || ^2`.
- Add an `/astro` integration for Astro 4 through 7. Imports return Astro images with `src`, `width`, `height`, and `format` properties.
- Export the `Options` and `TldrawImageOptions` types from the package root.

### Changed

- **Breaking:** Return plugin factories directly from CommonJS `require()` calls to the bundler entry points. Remove `.default` from existing calls.
- **Breaking:** Support Rollup 5 and raise the minimum supported Rollup version to 4.1, dropping Rollup 3 and 4.0.x.
- **Breaking:** Limit the Rolldown peer dependency to stable 1.x releases (`^1`), dropping support for release candidates.
- Pick up the tldraw 5.7 renderer and Puppeteer 26 updates for `.tldr` conversions.
- Update Unicode transliteration when matching slugified frame and page names. For example, `BÜRO` now matches `buero`.
- Color and wrap verbose logs only when writing to a terminal, keeping piped and CI output plain.

### Removed

- **Breaking:** Drop support for webpack 4. The webpack plugin now requires webpack 5.
- **Breaking:** Remove the `./*` wildcard export, restricting deep imports to explicit package entry points. Keep `package.json` available as an explicit export.

### Fixed

- Fix `.tldr` imports in esbuild by loading generated SVG and PNG files with the `file` loader by default and honoring custom loaders for each format.
- Fix the `/bun` entry point to return a Bun plugin with the `setup` function required by `Bun.build()`.
- Resolve relative importer paths against Farm’s project root when locating `.tldr` files.

### Documentation

- Refresh the getting started guide with Node.js and pnpm requirements, updated bundler configuration examples, and guidance on image loaders and asset modules.
- Document Rsbuild and Astro setup, including how to use Astro’s `<Image />` component, declare `ImageMetadata` types, and configure the cache directory.
- Document how pnpm links agent skills and how the mocked conversion tests differ from the browser tests.

### Maintenance

- Raise the minimum runtime dependency versions to `@kitschpatrol/tldraw-cli` 6.1.4, `lognow` 0.9.2, and `unplugin` 3.8.0 ([#4](https://github.com/kitschpatrol/unplugin-tldraw/pull/4)).
- Share a single typed `unplugin` instance across bundler entry points and use explicit `.ts` extensions for relative imports.
- Add build tests for Vite, webpack, Rspack, Rsbuild, Rollup, Rolldown, Farm, and esbuild covering regular and dark-mode imports. Check custom esbuild loaders, Astro image metadata, and Bun’s plugin interface.
- Build the package before running `pnpm lint` or `pnpm fix`, tighten import checks for source files and readme examples, and exclude test fixtures from static analysis.
- Refresh shared-config, chagent, tsdown, Playwright, Vite, Rolldown, Rspack, webpack, and other development dependencies. Upgrade development builds to Farm 2 and Rollup 5 and add Rsbuild and Astro.
- Update pnpm to 12.31.0, migrate the ESLint peer exception to a `:peer` override, refresh minimum release age exemptions, and remove the obsolete `unrs-resolver` build approval.
- Add workspace overrides for `glob`, `minimatch`, `domutils`, `css-select`, and `css-what`, and exclude Farm 2’s unused Vite 5 dependency.
- Refresh GitHub Actions for CI, release notes, repository metadata sync, and automated dependency updates. Check release tags with `git merge-base --is-ancestor` and fetch the full Git history for dependency updates.

## [1.1.6] - 2026-12-02

### Changed

- Use the tldraw 5.6.2 renderer for `.tldr` imports, supporting sketches with newer shape schemas.

### Security

- Raise the minimum `@kitschpatrol/tldraw-cli` version to 6.1.2 to pick up fixes for three advisories affecting `@hono/node-server` and `ws` ([#3](https://github.com/kitschpatrol/unplugin-tldraw/pull/3)).

### Documentation

- Refresh the readme’s contribution guidance and document how `chagent` maintains the changelog.

### Maintenance

- Update the runtime logging dependency `lognow` to ^0.8.10.
- Add a package changelog and configure `pnpm release` to generate its entries with `chagent` ^0.9.0.
- Refresh shared-config, Vite, Vitest, Playwright, tsdown, and other development dependencies. Limit development installs of `@farmfe/core` to ^1.7.11.
- Refresh GitHub Actions for CI, release notes and publishing, repository metadata sync, and automated dependency updates.
- Update pnpm to 12.25.1 and refresh the workspace’s minimum release age exemptions for updated dependencies.
- Allow pnpm to synchronize `tsdown`’s agent skills into the workspace.

## [1.1.5] - 2026-11-02

### Maintenance

- Refresh runtime dependency requirements, including `@kitschpatrol/tldraw-cli` ^6.1.1, `unplugin` ^3.7.0, `lognow` ^0.8.7, `pretty-ms` ^10.0.0, and Node.js type definitions.
- Refresh development dependencies, shared-config, and pnpm to 12.16.1, and remove obsolete ESLint and Knip exclusions.
- Replace the `prepare` script and standalone skills dependency with pnpm workspace skill permissions and synchronization directories.
- Run automated dependency-update PRs monthly and refresh release, metadata, and dependency-workflow actions.
- Exclude loopback URLs from automated link checks and allow checks with no input links to succeed.

## [1.1.4] - 2026-10-06

### Changed

- **Breaking:** Restrict supported Node.js versions to `^24.16.0 || >=26.3.0`, dropping Node.js 25 and Node.js 26.0–26.2.

### Maintenance

- Refresh runtime dependency requirements, including `@kitschpatrol/tldraw-cli` ^6.1.0, `unplugin` ^3.4.0, logging, concurrency, and output-formatting utilities.
- Upgrade development tooling to pnpm 12 and Vitest 5, refresh build and lint dependencies, and simplify configuration and cache-pruning code.
- Add dependency-provided skill synchronization during `prepare` and rename the deep-clean script to `clean-deep`.
- Add a weekly dependency-update PR workflow, pin release and metadata actions to commit hashes, and correct link-check error logging.

## [1.1.3] - 2026-08-25

### Changed

- **Breaking:** Raise the minimum supported Node.js version to 24.16.0.

### Documentation

- Correct the VS Code preview extension identifier and installation command, and update README links.

### Maintenance

- Refresh runtime dependencies, including `@kitschpatrol/tldraw-cli` ^6.0.3, `lognow` ^0.8.0, and Node.js 24 type definitions.
- Refresh development dependencies and pnpm, add VS Code lint/fix tasks, and simplify TypeScript and lint configuration.
- Add automated repository and website link checks on pushes, pull requests, and a weekly schedule.
- Simplify GitHub release creation with semantic-version tag filters and default-branch validation, and switch npm publishing to one-time-password authentication.

## [1.1.2] - 2026-07-07

### Maintenance

- Update declared runtime requirements to `@kitschpatrol/tldraw-cli` ^6.0.1 and `unplugin` ^3.3.0.
- Migrate development tooling to shared-config 8, Vite 8, and TypeScript 6; require Node.js >=24.16.0 for development and refactor source and tests for stricter linting.

## [1.1.1] - 2026-06-06

### Changed

- **Breaking:** Raise the minimum supported Node.js version from 22.18.0 to 22.22.2.

### Maintenance

- Upgrade the conversion engine to `@kitschpatrol/tldraw-cli` 6 for tldraw 5 and refresh logging and Node.js type dependencies.
- Migrate to pnpm 11, refresh development dependencies and CI actions, and correct npm-token forwarding in the publishing script.

## [1.1.0] - 2026-04-29

### Changed

- Expand optional peer compatibility to Nuxt 4 and Rollup 4, and declare Rspack 1/2 and Rolldown >=1.0.0-rc.1 peers.

### Documentation

- Update the README's MIT license link.

### Maintenance

- Refresh shared-config and bundler development dependencies for the expanded peer ranges.

## [1.0.0] - 2026-04-27

### Added

- Import local `.tldr` sketches as SVG (default) or PNG asset paths through Vite, webpack, Rspack, Rollup, Rolldown, esbuild, Farm, and Bun integrations.
- Provide a Nuxt module that registers the Vite and webpack plugins and accepts options through the `tldraw` configuration key.
- Configure format, dark mode, transparency, SVG style removal, padding, and scale globally or per import, with default padding of 32 and scale of 1; accept explicit or bare-key boolean query flags.
- Select individual frames or pages by name, ID, or slug through import query parameters.
- Persist cached images under configurable `node_modules/.cache/tldraw`, invalidate results when source content or conversion options change, and support disabling caching or pruning unused images after builds.
- Deduplicate simultaneous conversion requests, limit parallel browser exports to two by default, and optionally log conversion timing and output sizes.
- Ship an ESM package for Node.js >=22.18.0, exposing `unplugin` and `unpluginFactory` at the root and `TldrawExport` and `resolveOptions` through `/api` for direct conversion and cache management.
- Provide `/client` TypeScript declarations for `.tldr` imports and query imports ending in `&tldr` or `&tldraw`.

### Documentation

- Add npm installation instructions, bundler configuration examples, TypeScript setup, image-option and caching guides, and optional VS Code preview-extension guidance.
- Document migration from `@kitschpatrol/vite-plugin-tldraw`, including new import and type references, string asset paths, configuration options, and cache location.

### Maintenance

- Establish tsdown builds, shared linting and formatting, Vitest and Playwright tests, cross-platform CI, and npm/GitHub release automation.

[1.0.0]: https://github.com/kitschpatrol/unplugin-tldraw/releases/tag/v1.0.0
[1.1.0]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.0.0...v1.1.0
[1.1.1]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.0...v1.1.1
[1.1.2]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.1...v1.1.2
[1.1.3]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.2...v1.1.3
[1.1.4]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.3...v1.1.4
[1.1.5]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.4...v1.1.5
[1.1.6]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.5...v1.1.6
[1.1.7]: https://github.com/kitschpatrol/unplugin-tldraw/compare/v1.1.6...v1.1.7
