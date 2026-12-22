import { env } from '$env/dynamic/private'
import { paraglideMiddleware } from '$lib/i18n/server'
import { extractLocaleFromRequest, isLocale } from '$lib/i18n/runtime'
import { LANG_PREFIX } from '$lib/main'
import { dev } from '$app/environment'
import type { Handle } from '@sveltejs/kit'
import { sequence } from '@sveltejs/kit/hooks'

const MATOMO_ID = env.MATOMO_ID || ''
const MATOMO_URL = env.MATOMO_URL || ''

// Until the launch the landing is not indexed: `NOINDEX` adds `X-Robots-Tag: noindex`
// to every response of the server and makes `robots.txt` disallow everything. Any value
// but an empty one, `false` or `0` turns it on. It is a runtime setting, so lifting it
// is a change of the release values, no rebuild. `robots.txt` is answered here and
// not from `static/`, whose files the server sends before the hooks run.
const noindex = () => !['', 'false', '0'].includes(env.NOINDEX?.trim().toLowerCase() ?? '')

const handleIndexing: Handle = async ({ event, resolve }) => {
  const hidden = noindex()
  const response =
    new URL(event.request.url).pathname === '/robots.txt'
      ? new Response(`User-agent: *\nDisallow:${hidden ? ' /' : ''}\n`, {
          headers: { 'content-type': 'text/plain; charset=utf-8' }
        })
      : await resolve(event)
  if (hidden) response.headers.set('x-robots-tag', 'noindex')
  return response
}

// A redirect answered by the hook itself rather than thrown, so the hooks before it
// (the indexing one) see the response.
const redirectTo = (status: 301 | 302, location: string) =>
  new Response(null, { status, headers: { location } })

// The landing answers the bare domain and serves every language under one
// reserved prefix. Two families of addresses are answered here, before the router.
const handleLanguageRouting: Handle = ({ event, resolve }) => {
  const { pathname, search } = new URL(event.request.url)

  // `/` and the prefix itself send the visitor to the page of their language:
  // the language chosen with the selector, then the browser language, then French.
  // The query string is kept so a cohort parameter such as Pix's survives.
  // The target is assembled by hand: Paraglide's `localizeUrl` would drop the
  // trailing slash of the home address, which the home route keeps (`always`).
  if (pathname === '/' || pathname === LANG_PREFIX || pathname === `${LANG_PREFIX}/`) {
    const locale = extractLocaleFromRequest(event.request)
    return redirectTo(302, `${LANG_PREFIX}/${locale}/${search}`)
  }

  // The languages used to be served at `/fr/...`, `/en/...` and `/da/...`, which
  // are Instance paths of the platform. Those addresses moved under the prefix.
  const legacy = pathname.split('/')[1]
  if (isLocale(legacy)) {
    const rest = pathname.slice(legacy.length + 1)
    return redirectTo(301, `${LANG_PREFIX}/${legacy}${rest || '/'}${search}`)
  }

  return resolve(event)
}

function getScheme(value?: string): 'light' | 'dark' | 'system' {
  return value === 'light' || value === 'dark' ? value : 'system'
}

const MATOMO_BLOCK = /<!-- Matomo -->[\s\S]*?<!-- End Matomo Code -->/

const handleParaglide: Handle = ({ event, resolve }) =>
  paraglideMiddleware(event.request, ({ request, locale }) => {
    event.request = request

    return resolve(event, {
      transformPageChunk: ({ html }) => {
        const page = html
          .replaceAll('%lang%', locale)
          .replace('%scheme%', getScheme(event.cookies.get('scheme')))

        // Without both settings the tracker only produces 404s, so drop it entirely.
        if (!MATOMO_ID || !MATOMO_URL) return page.replace(MATOMO_BLOCK, '')

        return page.replaceAll('%matomo_id%', MATOMO_ID).replaceAll('%matomo_url%', MATOMO_URL)
      }
    })
  })

// adapter-node compresses files in `build/client` ahead of time, but not the pages it renders.
// The home page is ~87 KB of HTML and ~14 KB gzipped, which is seconds on a slow connection.
const handleCompression: Handle = async ({ event, resolve }) => {
  const response = await resolve(event)
  const gzipOk = /\bgzip\b/.test(event.request.headers.get('accept-encoding') ?? '')
  const isHtml = response.headers.get('content-type')?.startsWith('text/html')

  if (dev || !gzipOk || !isHtml || !response.body || response.headers.has('content-encoding')) {
    return response
  }

  const headers = new Headers(response.headers)
  headers.set('content-encoding', 'gzip')
  headers.append('vary', 'Accept-Encoding')
  headers.delete('content-length')

  return new Response(response.body.pipeThrough(new CompressionStream('gzip')), {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

export const handle: Handle = sequence(
  handleIndexing,
  handleLanguageRouting,
  handleCompression,
  handleParaglide
)
