/**
 * Prerender trang công khai thành HTML tĩnh sau `vite build`.
 * Sinh ra trong dist/:
 * - index.html, terms/index.html, login/index.html... (có sẵn nội dung và meta SEO)
 * - app-shell.html: khung rỗng có noindex cho mọi đường dẫn /app/*
 * - 404.html: trang không tìm thấy (Cloudflare Pages trả mã 404 thật)
 * - sitemap.xml và robots.txt
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

type PageMeta = { title: string; description?: string; index: boolean }
type PublicPage = PageMeta & { path: string }
type ServerEntry = {
  render(url: string): Promise<string>
  publicPages: PublicPage[]
  appMeta: PageMeta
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

async function write(relativePath: string, content: string) {
  const file = join(dist, relativePath)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
  console.log(`  dist/${relativePath}`)
}

console.log('Prerender:')

for (const page of server.publicPages) {
  const html = await server.render(page.path)
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}/index.html`
  await write(file, buildPage(page, html, page.path))
}

await write('app-shell.html', buildPage(server.appMeta, ''))
await write('404.html', buildPage(server.notFoundMeta, await server.render('/__not-found__')))

const indexedPages = server.publicPages.filter((page) => page.index)
await write(
  'sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexedPages.map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n'),
)
await write(
  'robots.txt',
  ['User-agent: *', 'Disallow: /app', `Sitemap: ${siteUrl}/sitemap.xml`, ''].join('\n'),
)

await rm(ssrDir, { recursive: true, force: true })
