// Télécharge toutes les images du site Lovable dans public/images
import { mkdir, writeFile } from 'node:fs/promises'
import { IMG } from '../src/data/images.js'

await mkdir('public/images', { recursive: true })
let ok = 0
for (const [key, { file, remote }] of Object.entries(IMG)) {
  try {
    const res = await fetch(remote)
    if (!res.ok) throw new Error(res.status)
    await writeFile(`public/images/${file}`, Buffer.from(await res.arrayBuffer()))
    ok++
    console.log('✓', file)
  } catch (e) {
    console.log('✗', key, file, String(e))
  }
}
console.log(`${ok}/${Object.keys(IMG).length} images téléchargées`)
