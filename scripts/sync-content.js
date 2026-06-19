import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, '..')
const contentDir = join(rootDir, 'content')
const siteDir = join(rootDir, 'site')

const syncTargets = ['book', 'cases', 'prompts', 'tools', 'glossary', 'assets']

if (!existsSync(contentDir)) {
  throw new Error(`Content directory not found: ${contentDir}`)
}

mkdirSync(siteDir, { recursive: true })

for (const target of syncTargets) {
  const source = join(contentDir, target)
  const destination = join(siteDir, target)

  if (!existsSync(source)) {
    continue
  }

  rmSync(destination, { recursive: true, force: true })
  cpSync(source, destination, {
    recursive: true,
    filter: (sourcePath) => !sourcePath.split(/[\\/]/).includes('node_modules')
  })
}

console.log(`Synced content to site: ${syncTargets.join(', ')}`)

