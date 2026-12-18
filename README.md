# npm-check-updates: changelog links

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official [ModJolt](https://github.com/modjolt/modjolt) mod.** ModJolt: you describe the feature you want in an app, Claude Code builds it, and ModJolt keeps it working when the app updates. Not endorsed by the npm-check-updates project.

![Terminal: ncu --format changelog lists each upgraded package with a link to its changelog or GitHub release](images/changelog.png)

**Run it in your project**, with the Node.js that npm-check-updates needs:

```bash
npx --package https://github.com/modjolt/npm-check-updates-changelog-links/releases/download/v23.1.1-1/npm-check-updates.tgz ncu --format changelog
```

In [npm-check-updates](https://github.com/raineorshine/npm-check-updates) **v23.1.1**, an opt-in `--format changelog` that links each upgrade to its changelog or release notes.

**Asked for in** [npm-check-updates #570](https://github.com/raineorshine/npm-check-updates/issues/570) ([our answer](https://github.com/raineorshine/npm-check-updates/issues/570#issuecomment-7670053767)).

## Install

**Runs on macOS.** It also runs on Linux. Checked on Debian, in a virtual machine.

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me raineorshine/npm-check-updates with this exact mod: https://github.com/modjolt/npm-check-updates-changelog-links/tree/1634665d18f1ba2fa8681c3a5e3e4b03b2d9396c/changelog-links and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the npm-check-updates version the mod names. Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `1634665d18f1ba2fa8681c3a5e3e4b03b2d9396c`.

## What it does and does not do

`--format changelog` adds a link per upgraded package: to the changelog file the installed package ships (CHANGELOG.md, History.md, CHANGES…, including a monorepo package's own folder), otherwise to the GitHub releases matching the new version or the GitLab releases page, falling back to the homepage. It reads the installed package.json and makes no extra requests. Checked offline with a static registry and fake packages: the exact link (or none) for 8 kinds of package under three format combinations; a guard keeps 13 runs without the option byte-identical to stock. ncu's own tests show no new failures (9 new). Links are not checked to exist. It answers [npm-check-updates#570](https://github.com/raineorshine/npm-check-updates/issues/570).

**Create.** Ask Claude to extend this mod and keep these checks. That stays on your machine until you share it.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. | 2026-12-13, on a Mac. Code: npm-check-updates v23.1.1, mod tree `1634665d18f1ba2fa8681c3a5e3e4b03b2d9396c`. Evidence: `changelog-links/images/changelog.png` in that tree. Checks: `links-shown` and `stock-unchanged`. |
| Linux | The app runs on Linux. | Debian 13 virtual machine. Code: npm-check-updates v23.1.1, mod tree `1634665d18f1ba2fa8681c3a5e3e4b03b2d9396c`. |

Checked with Node.js 24. Node.js 24 (the app refuses Node 22). Builds the app before its checks.

## Licence

Independent mod, not endorsed by the npm-check-updates project; the code change follows npm-check-updates's Apache-2.0 licence ([UPSTREAM-LICENSE](changelog-links/UPSTREAM-LICENSE)); this repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
