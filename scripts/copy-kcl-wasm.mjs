import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const requireFromSdk = createRequire(require.resolve('@kittycad/lib/package.json'))
const manifestPath = requireFromSdk.resolve('@kittycad/kcl-wasm-lib/package.json')
const { files } = JSON.parse(await readFile(manifestPath, 'utf8'))
const filenames = files.filter(file => file.endsWith('.wasm'))
if (filenames.length !== 1) {
  throw new Error('@kittycad/kcl-wasm-lib must list exactly one .wasm file')
}

const [filename] = filenames
await mkdir('public', { recursive: true })
await copyFile(join(dirname(manifestPath), filename), join('public', filename))
