import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const requireFromSdk = createRequire(require.resolve('@kittycad/lib/package.json'))
const manifestPath = requireFromSdk.resolve('@kittycad/kcl-wasm-lib/package.json')
const { files } = JSON.parse(await readFile(manifestPath, 'utf8'))
const filename = files.find(file => file.endsWith('_bg.wasm'))
if (!filename) {
  throw new Error('@kittycad/kcl-wasm-lib does not list a Wasm binary')
}

await mkdir('public', { recursive: true })
await copyFile(join(dirname(manifestPath), filename), join('public', filename))
