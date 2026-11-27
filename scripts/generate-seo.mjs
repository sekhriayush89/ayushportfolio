// Writes static robots.txt, sitemap.xml and llms.txt into /public so they exist
// in the repo and dev server. `npm run build` regenerates them in dist/ using SITE_URL.
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../src/siteData.js'
import { robotsTxt, sitemapXml, llmsTxt } from './seo-files.mjs'

const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const base = (process.env.SITE_URL || site.url).replace(/\/+$/, '')
await writeFile(path.join(pub, 'robots.txt'), robotsTxt(base))
await writeFile(path.join(pub, 'sitemap.xml'), sitemapXml(base))
await writeFile(path.join(pub, 'llms.txt'), llmsTxt(base))
console.log(`[seo] public/robots.txt, sitemap.xml, llms.txt written for ${base}`)
