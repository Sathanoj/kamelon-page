#!/usr/bin/env node
/**
 * Gera os cards da landing a partir dos `meta.json` da galeria Kamelon-Projects.
 *
 * Saída (versionada, para o build não depender de rede):
 *   src/data/projects.generated.json
 *   public/projects/<id>.webp
 *
 * Uso:
 *   npm run projects:sync
 *   GALLERY_DIR=/caminho/da/galeria npm run projects:sync
 *
 * Sem a galeria em ../kamelon-projects, clona o repositório público em .cache/.
 */

import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUT_JSON = join(ROOT, 'src/data/projects.generated.json')
const OUT_IMG = join(ROOT, 'public/projects')
const GALLERY_REPO = 'https://github.com/Sathanoj/Kamelon-Projects.git'

const hasEntries = (dir) =>
  readdirSync(dir, { withFileTypes: true }).some(
    (d) => d.isDirectory() && !d.name.startsWith('.') && existsSync(join(dir, d.name, 'meta.json')),
  )

function locateGallery() {
  const candidates = [
    process.env.GALLERY_DIR,
    join(ROOT, '..', 'kamelon-projects'),
    join(ROOT, '..', 'Kamelon-Projects'),
  ].filter(Boolean)

  for (const candidate of candidates) {
    const dir = resolve(candidate)
    if (existsSync(dir) && hasEntries(dir)) return { dir, cloned: false }
  }

  const cache = join(ROOT, '.cache/kamelon-projects')
  rmSync(cache, { recursive: true, force: true })
  mkdirSync(dirname(cache), { recursive: true })

  console.log(`  galeria não está ao lado — clonando em .cache/`)
  const clone = spawnSync('git', ['clone', '--depth', '1', '--quiet', GALLERY_REPO, cache], {
    stdio: 'inherit',
  })
  if (clone.status !== 0) {
    throw new Error('não consegui clonar a galeria; defina GALLERY_DIR')
  }
  return { dir: cache, cloned: true }
}

function readEntries(gallery) {
  const entries = []

  for (const entry of readdirSync(gallery, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue

    const dir = join(gallery, entry.name)
    const metaPath = join(dir, 'meta.json')
    if (!existsSync(metaPath)) continue

    let meta
    try {
      meta = JSON.parse(readFileSync(metaPath, 'utf8'))
    } catch (error) {
      console.warn(`  ! ${entry.name}/meta.json inválido (${error.message}) — ignorado`)
      continue
    }

    if (!meta.id || !meta.name || !meta.repo) {
      console.warn(`  ! ${entry.name}: falta id, name ou repo — ignorado`)
      continue
    }
    if (meta.status === 'archived') continue

    entries.push({ dir, meta })
  }
  return entries
}

function build(entries) {
  rmSync(OUT_IMG, { recursive: true, force: true })
  mkdirSync(OUT_IMG, { recursive: true })

  return entries
    .map(({ dir, meta }) => {
      let image = ''
      if (meta.screenshot && existsSync(join(dir, meta.screenshot))) {
        cpSync(join(dir, meta.screenshot), join(OUT_IMG, `${meta.id}.webp`))
        image = `projects/${meta.id}.webp`
      }

      return {
        id: meta.id,
        name: meta.name,
        description: {
          pt: meta.tagline ?? '',
          en: meta.taglineEn ?? meta.tagline ?? '',
        },
        repo: meta.repo ?? '',
        url: meta.site ?? meta.releases?.url ?? meta.repo ?? '',
        image,
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
}

const { dir, cloned } = locateGallery()
const projects = build(readEntries(dir))

writeFileSync(OUT_JSON, `${JSON.stringify(projects, null, 2)}\n`)

console.log(`  galeria: ${dir}${cloned ? ' (clone temporário)' : ''}`)
console.log(`  ${projects.length} projeto(s) → src/data/projects.generated.json`)
for (const project of projects) {
  console.log(`    · ${project.id}${project.image ? '' : ' (sem screenshot)'}`)
}
