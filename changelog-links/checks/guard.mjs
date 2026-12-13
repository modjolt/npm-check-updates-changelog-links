// Guard: without --format changelog, ncu's output (stdout, stderr, exit code) is
// byte-identical to stock across existing output formats.
// `node guard.mjs record` writes stock-output.json from a stock build.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { makeProject, runNcu } from './fixture.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const baselineFile = path.join(here, 'stock-output.json')
const appRoot = process.cwd()

const CASES = [
  [],
  ['--format', 'no-group'],
  ['--format', 'repo'],
  ['--format', 'homepage,repo,diff'],
  ['--format', 'dep,installedVersion'],
  ['--format', 'homepage'],
  ['--format', 'diff', '--color'],
  ['--format', 'lines'],
  ['--format', 'group,repo', '--color'],
  ['--format', 'repo', '--color'],
  ['--jsonUpgraded'],
  ['--jsonAll'],
  ['--format', 'repo', '--upgrade'],
]

const dir = makeProject()
const results = {}
try {
  for (const args of CASES) {
    const r = runNcu(appRoot, dir, args)
    if (r.error) throw r.error
    results[args.join(' ') || '(no options)'] = { status: r.status, stdout: r.stdout, stderr: r.stderr }
    // --upgrade rewrites package.json (it is the last case, so nothing runs after it)
    if (args.includes('--upgrade')) {
      results[args.join(' ')].packageJson = fs.readFileSync(path.join(dir, 'package.json'), 'utf8')
    }
  }
} finally {
  fs.rmSync(dir, { recursive: true, force: true })
}

if (process.argv[2] === 'record') {
  fs.writeFileSync(baselineFile, JSON.stringify(results, null, 2) + '\n')
  console.log(`recorded ${Object.keys(results).length} stock outputs to ${path.basename(baselineFile)}`)
  process.exit(0)
}

const stock = JSON.parse(fs.readFileSync(baselineFile, 'utf8'))
const diffs = []
for (const [name, want] of Object.entries(stock)) {
  const got = results[name]
  for (const key of Object.keys(want)) {
    if (JSON.stringify(got?.[key]) !== JSON.stringify(want[key])) {
      diffs.push(`${name}: ${key} differs from stock\n  stock: ${JSON.stringify(want[key]).slice(0, 300)}\n  now:   ${JSON.stringify(got?.[key]).slice(0, 300)}`)
    }
  }
}
if (diffs.length) {
  console.error('FAIL: output changed without --format changelog\n- ' + diffs.join('\n- '))
  process.exit(1)
}
console.log(`ok: ${Object.keys(stock).length} outputs identical to stock`)
