import { env } from '$env/dynamic/private'
import { paraglideMiddleware } from '$lib/i18n/server'
import { dev } from '$app/environment'
import type { Handle } from '@sveltejs/kit'
import { sequence } from '@sveltejs/kit/hooks'

const MATOMO_ID = env.MATOMO_ID || ''
const MATOMO_URL = env.MATOMO_URL || ''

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

export const handle: Handle = sequence(handleCompression, handleParaglide)
