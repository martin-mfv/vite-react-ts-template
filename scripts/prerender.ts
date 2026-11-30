/**
 * Prerender sau `vite build`. Sinh ra trong dist/:
 * - index.html: trang chủ, có sẵn meta SEO (title, description, canonical, Open Graph)
 * - 404.html: trang không tìm thấy, HTML thuần không cần JavaScript (Cloudflare Pages trả mã 404 thật)
 * - sitemap.xml và robots.txt
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

type PageMeta = { title: string; description?: string; index: boolean }
type ServerEntry = {
  render(): string
  homeMeta: PageMeta
  notFoundMeta: PageMeta
  siteUrl: string
}

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const server = (await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)) as ServerEntry
const siteUrl = server.siteUrl.replace(/\/+$/, '')
const template = await readFile(join(dist, 'index.html'), 'utf8')

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function headTags(meta: PageMeta, path?: string): string {
  const tags = [`<title>${escapeHtml(meta.title)}</title>`]
  if (meta.description) {
    tags.push(`<meta name="description" content="${escapeHtml(meta.description)}" />`)
  }
  if (!meta.index) tags.push('<meta name="robots" content="noindex" />')
  if (path && meta.index) {
    const url = `${siteUrl}${path}`
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      '<meta property="og:type" content="website" />',
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    )
    if (meta.description) {
      tags.push(`<meta property="og:description" content="${escapeHtml(meta.description)}" />`)
    }
  }
  return tags.join('\n    ')
}

function buildPage(meta: PageMeta, appHtml: string, path?: string): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('<!--app-head-->', headTags(meta, path))
    .replace('<!--app-html-->', appHtml)
}

async function write(file: string, content: string) {
  await writeFile(join(dist, file), content)
  console.log(`  dist/${file}`)
}

console.log('Prerender:')

await write('index.html', buildPage(server.homeMeta, server.render(), '/'))

// Trang 404 không chạy React (app chỉ có trang chủ), nên bỏ script của app.
const notFoundHtml =
  '<main class="grid min-h-dvh place-items-center text-center"><div>' +
  '<h1 class="text-3xl">Không tìm thấy trang</h1>' +
  '<p class="mt-4"><a class="underline" href="/">Về trang chủ</a></p></div></main>'
await write(
  '404.html',
  buildPage(server.notFoundMeta, notFoundHtml)
    .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, ''),
)

await write(
  'sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${siteUrl}/</loc></url>`,
    '</urlset>',
    '',
  ].join('\n'),
)
await write('robots.txt', ['User-agent: *', `Sitemap: ${siteUrl}/sitemap.xml`, ''].join('\n'))

await rm(ssrDir, { recursive: true, force: true })
