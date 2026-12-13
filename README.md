# npm-check-updates: changelog links

> **Official ModJolt catalog mod.**

In [npm-check-updates](https://github.com/raineorshine/npm-check-updates) **v23.1.1**, an opt-in `--format changelog` that links each upgrade to its changelog or release notes.

![Terminal: ncu --format changelog lists each upgraded package with a link to its changelog or GitHub release](images/changelog.png)

## Try this mod

**Where it works** (ModJolt 0.4.0-rc.3, adding this mod as someone else's code):

| System | This mod | How we know |
|---|---|---|
| macOS (Apple silicon) | Supported | No browser checks. Its checks passed on the maintainers' Mac (2026-12-13). |
| Linux | Verified | In a Debian 13 virtual machine by the maintainers: not on real hardware, not in a desktop session. |

Build notes: Node.js 24 (the app refuses Node 22). Builds the app before its checks.

Paste this into Claude Code on your Mac or Linux machine:

```text
Give me raineorshine/npm-check-updates with this exact mod: https://github.com/modjolt/npm-check-updates-changelog-links/tree/1634665d18f1ba2fa8681c3a5e3e4b03b2d9396c/changelog-links and nothing else. If ModJolt is not installed, get it only from its official release https://github.com/modjolt/modjolt/releases/tag/v0.4.0-rc.3 and, before installing, verify the release and asset attestations with gh and check that the archive's SHA-256 is 0157dd5af28eb511f6777d3ef3fb35b0e6e86d9928a8ddb3c059999b18410053. Use a fresh copy of the npm-check-updates version the mod names. Show me what the mods change and stop for my own approval before any third-party code runs. Then open the working app. Stop if any verification fails.
```

This link is pinned to one exact version (commit `1634665d18f1ba2fa8681c3a5e3e4b03b2d9396c`); this page can change, the pinned files can't.

**Before you paste it:**
- Check that the ModJolt link in it really is `github.com/modjolt/modjolt`. An attestation shows the file came from that release; it doesn't make the code safe.
- It needs Claude Code on macOS (Apple silicon) or Linux ([see PLATFORMS](https://github.com/modjolt/modjolt/blob/main/docs/PLATFORMS.md)), Node.js 24 (the app refuses Node 22), git, the GitHub CLI (`gh`) signed in to any GitHub account (to verify the release), on Linux also bubblewrap, and a few GB free ([full list](https://github.com/modjolt/modjolt/blob/main/docs/QUICKSTART.md)).
- Use a test setup: the customised app runs with your own rights, and undo restores code, not data.

**What it does and doesn't do:** `--format changelog` adds a link per upgraded package: to the changelog file the installed package ships (CHANGELOG.md, History.md, CHANGES…, including a monorepo package's own folder), otherwise to the GitHub releases matching the new version or the GitLab releases page, falling back to the homepage. It reads the installed package.json and makes no extra requests. Checked offline with a static registry and fake packages: the exact link (or none) for 8 kinds of package under three format combinations; a guard keeps 13 runs without the option byte-identical to stock. ncu's own tests show no new failures (9 new). Links are not checked to exist. It answers [npm-check-updates#570](https://github.com/raineorshine/npm-check-updates/issues/570).

**[What it changes, its checks and evidence →](changelog-links/README.md)** · **Did it work for you? [Tell us](https://github.com/modjolt/modjolt/issues/new?template=it-worked.yml&title=Worked%3A%20modjolt/npm-check-updates-changelog-links%20on%20%3Csystem%3E)** (two minutes, optional) · Problems with this mod: open an issue here (no tokens, private URLs or credentials). ModJolt itself: [its repository](https://github.com/modjolt/modjolt).

Made with [ModJolt](https://github.com/modjolt/modjolt): *Don't rebuild it. Make it yours.* Independent mod, not endorsed by the npm-check-updates project; the code change follows npm-check-updates's Apache-2.0 licence ([UPSTREAM-LICENSE](changelog-links/UPSTREAM-LICENSE)); this repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)).

---

**This is a ModJolt mod:** one feature for your own copy of npm-check-updates, with the checks that show it works and the exact version it was built on. [ModJolt](https://github.com/modjolt/modjolt) brings game-style modding to the open-source apps you use every day, powered by AI: create features, install and combine other people's mods, share your own, and keep them working as the app evolves.

**[More mods in the catalog →](https://github.com/modjolt/modjolt#the-catalog)** · **[Make your own →](https://github.com/modjolt/modjolt#what-would-you-change)** · *Make the feature. Keep the change.*
