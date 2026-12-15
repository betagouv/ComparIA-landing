import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Handle, RequestEvent, ResolveOptions } from '@sveltejs/kit'

// The settings of the landing, changed by the tests that need them.
const privateEnv = vi.hoisted(() => ({}) as Record<string, string | undefined>)
vi.mock('$env/dynamic/private', () => ({ env: privateEnv }))
vi.mock('$env/dynamic/public', () => ({ env: {} }))

// The real `sequence` reads the SvelteKit request store, which only the server
// sets up. This naive chain has the same semantics for the tests: each handler
// resolves into the next one, and the last one into the real `resolve`.
vi.mock('@sveltejs/kit/hooks', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@sveltejs/kit/hooks')>()
  return {
    ...actual,
    sequence:
      (...handlers: Handle[]) =>
      async ({ event, resolve }: Parameters<Handle>[0]) => {
        const step = async (
          index: number,
          current: RequestEvent,
          options?: ResolveOptions
        ): Promise<Response> =>
          index === handlers.length
            ? resolve(current, options)
            : handlers[index]({
                event: current,
                resolve: (nextEvent?: RequestEvent, nextOptions?: ResolveOptions) =>
                  step(index + 1, nextEvent ?? current, nextOptions)
              })
        return step(0, event)
      }
  }
})

const { handle } = await import('./hooks.server')

// Tested by request: the test `resolve` stands in for the SvelteKit router and
// reports back the address the request was routed to and the language the page
// was rendered with (`%lang%` is replaced by the landing's own hook).
async function send(url: string, headers: Record<string, string> = {}) {
  const routed: string[] = []
  const event = {
    request: new Request(url, { headers }),
    cookies: { get: () => undefined }
  } as unknown as RequestEvent
  const resolve: Parameters<Handle>[0]['resolve'] = async (_event, opts) => {
    routed.push(_event.request.url)
    const html =
      (await opts?.transformPageChunk?.({ html: '<html lang="%lang%"></html>', done: false })) ?? ''
    return new Response(html, { headers: { 'content-type': 'text/html' } })
  }
  const result = await handle({ event, resolve } as Parameters<Handle>[0])
  return { result, routed }
}

describe('the language routing of the landing', () => {
  it('sends the root to the French page when nothing is known of the visitor', async () => {
    const { result } = await send('https://amphitheatre.ai/')
    expect(result.status).toBe(302)
    expect(result.headers.get('location')).toBe('/lang/fr/')
  })

  it('keeps the query string of the root', async () => {
    const { result } = await send('https://amphitheatre.ai/?c=pix')
    expect(result.headers.get('location')).toBe('/lang/fr/?c=pix')
  })

  it('remembers the language chosen with the selector', async () => {
    const { result } = await send('https://amphitheatre.ai/', { cookie: 'PARAGLIDE_LOCALE=da' })
    expect(result.headers.get('location')).toBe('/lang/da/')
  })

  it('follows the browser language when no choice was made', async () => {
    const { result } = await send('https://amphitheatre.ai/', {
      'accept-language': 'da-DK,da;q=0.9,en;q=0.8'
    })
    expect(result.headers.get('location')).toBe('/lang/da/')
  })

  it('prefers the chosen language over the browser language', async () => {
    const { result } = await send('https://amphitheatre.ai/', {
      cookie: 'PARAGLIDE_LOCALE=da',
      'accept-language': 'en'
    })
    expect(result.headers.get('location')).toBe('/lang/da/')
  })

  it('falls back to French for a browser language it does not speak', async () => {
    const { result } = await send('https://amphitheatre.ai/', { 'accept-language': 'de' })
    expect(result.headers.get('location')).toBe('/lang/fr/')
  })

  it('sends the prefix itself to the page of the visitor', async () => {
    const { result } = await send('https://amphitheatre.ai/lang?c=pix')
    expect(result.status).toBe(302)
    expect(result.headers.get('location')).toBe('/lang/fr/?c=pix')
  })

  it('moves the old language addresses under the prefix', async () => {
    const { result } = await send('https://amphitheatre.ai/da/about?c=pix')
    expect(result.status).toBe(301)
    expect(result.headers.get('location')).toBe('/lang/da/about?c=pix')
  })

  it('answers every language of the landing under its own address', async () => {
    for (const locale of ['fr', 'en', 'da']) {
      const { result, routed } = await send(`https://amphitheatre.ai/lang/${locale}/`)
      expect(result.status).toBe(200)
      expect(await result.text()).toContain(`<html lang="${locale}">`)
      expect(routed).toEqual(['https://amphitheatre.ai/'])
    }
  })

  it('routes the page addresses to the router without the language prefix', async () => {
    const { routed } = await send('https://amphitheatre.ai/lang/da/about')
    expect(routed).toEqual(['https://amphitheatre.ai/about'])
  })
})

describe('the indexing of the landing', () => {
  afterEach(() => {
    delete privateEnv.NOINDEX
  })

  it('lets search engines index the landing by default', async () => {
    const { result } = await send('https://amphitheatre.ai/lang/fr/about')
    expect(result.headers.has('x-robots-tag')).toBe(false)
  })

  it('allows crawling everything in robots.txt by default', async () => {
    const { result, routed } = await send('https://amphitheatre.ai/robots.txt')
    expect(result.status).toBe(200)
    expect(result.headers.get('content-type')).toMatch(/^text\/plain/)
    expect(await result.text()).toBe('User-agent: *\nDisallow:\n')
    expect(routed).toEqual([])
  })

  it('says noindex on every response while NOINDEX is set', async () => {
    privateEnv.NOINDEX = 'true'
    for (const url of ['/lang/fr/', '/lang/da/about', '/', '/da/about', '/robots.txt']) {
      const { result } = await send(`https://amphitheatre.ai${url}`)
      expect(result.headers.get('x-robots-tag'), url).toBe('noindex')
    }
  })

  it('disallows crawling everything in robots.txt while NOINDEX is set', async () => {
    privateEnv.NOINDEX = 'true'
    const { result } = await send('https://amphitheatre.ai/robots.txt')
    expect(result.status).toBe(200)
    expect(await result.text()).toBe('User-agent: *\nDisallow: /\n')
  })

  it('takes an explicit false as not set', async () => {
    for (const value of ['', 'false', '0']) {
      privateEnv.NOINDEX = value
      const { result } = await send('https://amphitheatre.ai/lang/fr/')
      expect(result.headers.has('x-robots-tag'), value).toBe(false)
    }
  })
})
