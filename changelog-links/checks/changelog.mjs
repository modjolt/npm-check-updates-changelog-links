// Proof: `ncu --format changelog` lists, for each upgraded package, the best-effort
// release-notes or changelog link derived from the installed package's metadata.
// Offline: static JSON registry and fixture node_modules (see fixture.mjs).
import fs from 'node:fs'
import { EXPECTED, makeProject, runNcu } from './fixture.mjs'

const appRoot = process.cwd()
const dir = makeProject()
const failures = []
const URL_RE = /https?:\/\/[^\s]+/g

/** Finds the table row of a package in ncu's output. */
const rowOf = (out, name) => out.split('\n').find(line => line.trim().split(/\s+/)[0] === name)

try {
  for (const format of ['changelog', 'group,changelog', 'repo,changelog']) {
    const r = runNcu(appRoot, dir, ['--format', format])
    if (r.status !== 0) {
      failures.push(`--format ${format}: exit ${r.status}: ${(r.stderr || r.stdout).trim().split('\n').slice(0, 3).join(' | ')}`)
      continue
    }
    for (const [name, expected] of Object.entries(EXPECTED)) {
      const row = rowOf(r.stdout, name)
      if (!row) {
        failures.push(`--format ${format}: no row for ${name}`)
        continue
      }
      const urls = row.match(URL_RE) || []
      if (format === 'repo,changelog') {
        // the changelog link comes after the repo link (when there is one)
        const last = urls.at(-1) || ''
        const ok = expected ? last === expected : !urls.some(u => u.includes('releases') || /changelog|history/i.test(u))
        if (!ok) failures.push(`--format ${format}: ${name} shows ${JSON.stringify(urls)}, expected last link ${JSON.stringify(expected)}`)
      } else {
        const want = expected ? [expected] : []
        if (JSON.stringify(urls) !== JSON.stringify(want))
          failures.push(`--format ${format}: ${name} shows ${JSON.stringify(urls)}, expected ${JSON.stringify(want)}`)
      }
    }
    if (rowOf(r.stdout, 'demo-current')) failures.push(`--format ${format}: demo-current is listed although it is up to date`)
  }
} finally {
  fs.rmSync(dir, { recursive: true, force: true })
}

if (failures.length) {
  console.error('FAIL: changelog links\n- ' + failures.join('\n- '))
  process.exit(1)
}
console.log(`ok: changelog links for ${Object.keys(EXPECTED).length} packages in 3 formats`)
