// The host serves only static files, so every address in the sitemap needs an HTML file in the build.
import { existsSync, readFileSync } from 'node:fs'

const urls = [...readFileSync('dist/client/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
const missing = urls.filter((url) => !existsSync(`dist/client${new URL(url).pathname}/index.html`))

if (!urls.length || missing.length) {
  throw new Error(`${urls.length} addresses in the sitemap. No HTML file for: ${missing.join(', ')}`)
}
console.log(`All ${urls.length} addresses in the sitemap have an HTML file.`)
