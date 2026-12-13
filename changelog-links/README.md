# raineorshine/npm-check-updates: See a changelog or release-notes link for each package npm-check-updates wants to upgrade

_In the author's words:_ Show changelog or release-notes links for upgraded packages (npm-check-updates#570): an opt-in --format changelog value that derives a best-effort link per upgrade from the installed package's metadata (repository, homepage, shipped CHANGELOG file), with no extra network requests

## What it does

**Benefit:** `ncu --format changelog` adds one link per upgrade that points to its **release notes or changelog**, so you can read what changed before you upgrade. It is opt-in: without `changelog` in `--format`, ncu's output is byte-for-byte the same as stock.

Each link is a best guess from the installed package's own `package.json` and files. It makes no network requests beyond what ncu already does:

1. If the package ships a changelog file (`CHANGELOG.md`, `History.md`, `CHANGES`, `RELEASE-NOTES`, `NEWS`, with or without `.md`, `.txt`, `.rst`, `.markdown` or `.adoc`), the link goes to that file in the package's repository. In a monorepo it goes to the package's own folder (from `repository.directory`), e.g. `https://github.com/<org>/<repo>/blob/HEAD/packages/<pkg>/CHANGELOG.md`.
2. Otherwise, on GitHub it links to the releases that match the new version (`https://github.com/<org>/<repo>/releases?q=2.0.0&expanded=true`). On GitLab it links to the releases page (`/-/releases`).
3. A package with no `repository` field is still covered: a `homepage` that points to a GitHub or GitLab repository is used as the repository. Any other `homepage` is used as the link.
4. Last comes the repository URL itself (other hosts). A package with none of these, or one that is not installed, gets no link, just as with `--format repo`.

It combines with the other `--format` values, for example `--format group,changelog` (grouped, as by default) or `--format repo,changelog`. The column sits after `homepage`/`repo` and before `diff`/`time`. The value is listed in `ncu --help --format`, the README options table and the option types.

Answers [raineorshine/npm-check-updates#570 "Feature: Show changelog URL for each new detected versions"](https://github.com/raineorshine/npm-check-updates/issues/570).

![After: `--format group,changelog` on a demo project; each upgrade shows a release-notes or changelog link, packages without metadata show none](images/changelog.png)

![Combined with the built-in `--format repo`](images/repo-and-changelog.png)

- **Verified on:** npm-check-updates **v23.1.1** (commit `161014ec6720`, released 2026-10-10, the latest release), macOS (darwin-arm64), **Node 24.21.0**. The package's `engines` asks for Node `^22.22.2 || ^24.15.0 || >=26` and the repository's `.npmrc` sets `engine-strict`, so install with Node 24 or a recent Node 22. This changes your own copy of npm-check-updates (the `npm-check-updates` command that `modjolt use --link` gives you), not a globally installed `ncu` from npm.

**Checks** (offline: ncu's own static JSON registry (`--registry ./registry.json`) and a demo project whose `node_modules` holds fake packages: GitHub shorthand, a GitHub monorepo package that ships `CHANGELOG.md`, one that ships `History.md`, GitLab, homepage-only on GitHub, homepage-only on another site, no metadata, not installed, already up to date):

- `links-shown` (proof, fails without the mod: stock rejects `--format changelog` as an invalid value): with `--format changelog` and `--format group,changelog`, every upgraded package's row shows exactly the expected link, or no link at all where there is none. With `--format repo,changelog` the expected link is the row's last link. The up-to-date package is not listed.
- `stock-unchanged` (guard): stdout, stderr and the exit code of 13 runs without `changelog` are byte-identical to stock v23.1.1. The runs cover the default output, `no-group`, `repo`, `homepage`, `homepage,repo,diff`, `dep,installedVersion`, `lines`, `diff --color`, `group,repo --color`, `repo --color`, `--jsonUpgraded`, `--jsonAll`, and `repo -u` (including the rewritten `package.json`). The baseline in `checks/stock-output.json` was recorded from stock twice, and the two recordings were identical.
- The app's own tests (`modjolt test`, offline, `tsc --noEmit` + `vitest run` without `test/doctor.test.ts`, which hangs without a network): on untouched v23.1.1, 917 pass and 109 fail, all of them tests that need the npm registry. With the mod, 926 pass and the same 109 fail; the mod adds `test/getChangelogUrl.test.ts` with 9 tests. With network access, the full unit suite (`vitest run`, doctor left out) gave stock 1027 passed / 1 failed and the mod 1036 passed / 1 failed. The one failure, yarn `getPeerDependencies v4`, fails on stock too. `eslint` and `prettier --check` are clean on the touched files.

**Limits**

- The links are guesses, and nothing checks that they exist. A GitHub project that publishes no releases shows an empty release search, and a project whose changelog lives only in its repository (not shipped in the package) gets that release search rather than the file.
- Like `--format repo`, it needs the packages installed (it reads `node_modules`), and it reads the *installed* version's metadata, not the new version's.
- The changelog file link points at the default branch (`HEAD`), not at the tag of the new version.
- As with ncu's other link columns, empty cells are dropped, so in `--format repo,changelog` a package with no repository link shows its changelog link in the repo column.
- Only the table output gets the column. `--jsonUpgraded`, `--jsonAll` and `--format lines` are unchanged.

## Get this feature

_No link to this mod has been added yet, so there is no request to paste. Its author adds one when they publish it (`modjolt export changelog-links --url <its GitHub address, pinned to a commit>`)._

## What changes

- `README.md`
- `src/cli-options.ts`
- `src/lib/getChangelogUrl.ts`
- `src/lib/getPackageJson.ts`
- `src/lib/logging.ts`
- `src/types/RunOptions.json`
- `src/types/RunOptions.ts`
- `test/getChangelogUrl.test.ts`

Flagged by the automatic screen (shown again before you approve):

- names a new network address: github.com (test/getChangelogUrl.test.ts)
- names a new network address: gitlab.com (test/getChangelogUrl.test.ts)
- names a new network address: git.example.com (test/getChangelogUrl.test.ts)

These addresses are expected values in unit tests. No request is made to them: the mod only builds link text.

## Compatibility and verification

| Field | Value |
|---|---|
| Upstream source | https://github.com/raineorshine/npm-check-updates.git |
| Base / mod version | v23.1.1 (`161014ec6720`) / mod `6f9183d16e33` |
| Last tested | VERIFIED on v23.1.1 · darwin-arm64 · Node 24.21.0 (engines require ^22.22.2, ^24.15.0 or >=26 with engine-strict) · 2026-12-13 |
| Behavioral checks | `links-shown` (fail without the mod, pass with it); guards: `stock-unchanged` (must not change) |
| Application regression coverage | `modjolt test` run by the author on 2026-12-13 (offline; `tsc --noEmit` + `vitest run` without the doctor tests): untouched v23.1.1 917 passed / 109 failed (registry-dependent tests), with the mod 926 passed / same 109 failed, no failures added. With network: stock 1027 / 1 failed, mod 1036 / 1 failed (same pre-existing yarn failure) |
| Runtime | `modjolt use --link` gives you a command that runs the last verified copy |
| Permissions and trust | Someone else's code. Nothing of it runs before your own approval. Its checks, dependency install and build then run in the macOS sandbox: your home folder, other projects and drives closed, writes only inside the app copy, no network (the dependency download alone reaches package registries, with no install scripts). The app then runs with your own rights |
| Dependencies | none |

Author-reported evidence; your agent runs every check again on your copy before the mod is used. A passing check proves the behaviour it tests, not that the code is safe or bug-free. This is not a security certification.

## Make it yours

```text
Extend this mod with my idea: <your idea>. Keep changelog-links as a pinned parent, verify my new behavior independently and prepare my extension for sharing without publishing it yet.
```

## Update or remove

Ask your agent to update raineorshine/npm-check-updates or remove this mod. An update carries the mod to the new release and checks it again; if it cannot be made green, your copy stays as it was. `modjolt undo` goes back one step. This covers the app's code only; data the app stored while the mod ran stays.

## Credits and license

- npm-check-updates is made by Tomas Junnonen, Raine Revere and the npm-check-updates contributors (Apache-2.0). The request is #570 by yvele (2019), with 27 thumbs-up.
- The design follows the issue thread. raineorshine asked for an opt-in `--format` value and no extra HTTP requests. CreativeTechGuy proposed reading the installed package's `package.json` and a best-effort, repository-based link. Sparticuz pointed out the built-in `--format repo`, and TheSeg asked for the `homepage` field (since then `--format homepage`). This mod reuses ncu's own repository parsing (`hosted-git-info`, as in `--format repo`). There is no upstream pull request for #570 (checked 2026-12-13).
- Built-in alternatives: `--format repo` (repository link), `--format homepage` and `--format diff` (npmdiff.dev comparison). Clement134's `get-changelog-cli`, mentioned in the issue, is a separate tool that looks changelogs up online.
- Upstream: [raineorshine/npm-check-updates](https://github.com/raineorshine/npm-check-updates.git), Apache-2.0; its licence: [UPSTREAM-LICENSE](UPSTREAM-LICENSE) (no NOTICE file upstream). The code change is a modification of raineorshine/npm-check-updates and is shared under its licence.
- This mod: ModJolt
- Independent mod, not endorsed by the raineorshine/npm-check-updates project. Made with ModJolt (this line may be removed; licence notices stay).
