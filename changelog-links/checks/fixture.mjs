// Builds an offline test project for ncu: a package.json, installed packages in
// node_modules with fake metadata, and a static JSON registry (no network).
// Shared by changelog.mjs (proof) and guard.mjs (guard).
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// name -> { from: declared range, to: registry version, pkg: installed package.json extras, files: extra files }
export const PACKAGES = {
  'demo-gh-releases': {
    from: '^1.0.0',
    to: '2.0.0',
    pkg: { repository: 'github:demo-org/gh-releases', homepage: 'https://github.com/demo-org/gh-releases#readme' },
  },
  'demo-mono-changelog': {
    from: '~3.1.0',
    to: '3.2.0',
    pkg: {
      repository: {
        type: 'git',
        url: 'git+https://github.com/demo-org/mono.git',
        directory: 'packages/demo-mono-changelog',
      },
    },
    files: { 'CHANGELOG.md': '# Changelog\n' },
  },
  'demo-history': {
    from: '^0.4.0',
    to: '0.5.1',
    pkg: { repository: { type: 'git', url: 'https://github.com/demo-org/history.git' } },
    files: { 'History.md': '0.4.0 / 2026-01-01\n' },
  },
  'demo-gitlab': {
    from: '^5.0.0',
    to: '6.0.0',
    pkg: { repository: 'gitlab:demo-group/demo-gitlab' },
  },
  'demo-homepage-github': {
    from: '^1.2.0',
    to: '1.3.0',
    pkg: { homepage: 'https://github.com/demo-org/homepage-github#readme' },
  },
  'demo-homepage-site': {
    from: '^2.0.0',
    to: '2.1.0',
    pkg: { homepage: 'https://docs.demo-site.example/' },
  },
  'demo-no-metadata': {
    from: '^1.0.0',
    to: '1.0.5',
    pkg: {},
  },
  'demo-not-installed': {
    from: '^9.0.0',
    to: '10.0.0',
    pkg: null,
  },
  'demo-current': {
    from: '^4.0.0',
    to: '4.0.0',
    pkg: { repository: 'github:demo-org/current' },
  },
}

// the link each upgraded package must show with --format changelog ('' = no link)
export const EXPECTED = {
  'demo-gh-releases': 'https://github.com/demo-org/gh-releases/releases?q=2.0.0&expanded=true',
  'demo-mono-changelog': 'https://github.com/demo-org/mono/blob/HEAD/packages/demo-mono-changelog/CHANGELOG.md',
  'demo-history': 'https://github.com/demo-org/history/blob/HEAD/History.md',
  'demo-gitlab': 'https://gitlab.com/demo-group/demo-gitlab/-/releases',
  'demo-homepage-github': 'https://github.com/demo-org/homepage-github/releases?q=1.3.0&expanded=true',
  'demo-homepage-site': 'https://docs.demo-site.example/',
  'demo-no-metadata': '',
  'demo-not-installed': '',
}

/** Creates the project in a new temp folder and returns its path. */
export function makeProject() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ncu-changelog-'))
  const deps = {}
  const registry = {}
  for (const [name, p] of Object.entries(PACKAGES)) {
    deps[name] = p.from
    registry[name] = p.to
    if (!p.pkg) continue
    const pdir = path.join(dir, 'node_modules', name)
    fs.mkdirSync(pdir, { recursive: true })
    const installed = p.from.replace(/^\W+/, '')
    fs.writeFileSync(
      path.join(pdir, 'package.json'),
      JSON.stringify({ name, version: installed, ...p.pkg }, null, 2),
    )
    for (const [file, content] of Object.entries(p.files || {})) fs.writeFileSync(path.join(pdir, file), content)
  }
  fs.writeFileSync(
    path.join(dir, 'package.json'),
    JSON.stringify({ name: 'demo-app', version: '1.0.0', dependencies: deps }, null, 2),
  )
  fs.writeFileSync(path.join(dir, 'registry.json'), JSON.stringify(registry, null, 2))
  fs.mkdirSync(path.join(dir, 'home'))
  return dir
}

/** Runs the built ncu CLI of the app in the project, offline. */
export function runNcu(appRoot, dir, args) {
  const env = { ...process.env, HOME: path.join(dir, 'home'), USERPROFILE: path.join(dir, 'home') }
  for (const k of Object.keys(env)) if (/^(npm_|NCU_|FORCE_COLOR|NO_COLOR)/i.test(k)) delete env[k]
  const r = spawnSync(
    process.execPath,
    [path.join(appRoot, 'build', 'cli.js'), '--registry', './registry.json', '--packageFile', 'package.json', ...args],
    { cwd: dir, env, encoding: 'utf8', timeout: 60000 },
  )
  // the temp folder differs per run; replace it so outputs can be compared
  const norm = s => (s || '').split(dir).join('<PROJECT>')
  return { status: r.status, stdout: norm(r.stdout), stderr: norm(r.stderr), error: r.error }
}
