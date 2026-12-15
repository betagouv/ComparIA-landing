import { m } from '$lib/i18n/messages'
// Our translations only use a few tags. A small allow-list keeps stray markup out
// without shipping a full HTML sanitizer (about 55 KB compressed) to every visitor.
const ALLOWED_TAGS: Record<string, string[]> = {
  a: ['href', 'rel', 'target', 'title', 'class', 'aria-controls'],
  span: ['class'],
  p: [],
  br: [],
  strong: [],
  em: [],
  b: [],
  i: [],
  ul: [],
  ol: [],
  li: []
}
const TAG_RE = /<(\/?)([a-z][a-z0-9]*)\b([^<>]*)>/gi
const ATTR_RE = /([a-z][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi
const SAFE_HREF_RE = /^(https?:|mailto:|\/|#)/i

export function sanitize(html: string, allowLinks = true): string {
  return html.replace(TAG_RE, (_, close: string, name: string, attrs: string) => {
    const tag = name.toLowerCase()
    const allowedAttrs = ALLOWED_TAGS[tag]
    if (!allowedAttrs || (tag === 'a' && !allowLinks)) return ''
    if (close) return `</${tag}>`
    const kept = [...attrs.matchAll(ATTR_RE)]
      .map(([, key, double, single]) => [key.toLowerCase(), (double ?? single).trim()])
      .filter(
        ([key, value]) => allowedAttrs.includes(key) && (key !== 'href' || SAFE_HREF_RE.test(value))
      )
      .map(([key, value]) => ` ${key}="${value.replaceAll('"', '&quot;')}"`)
    return `<${tag}${kept.join('')}>`
  })
}

export function propsToAttrs(props: Record<string, unknown>): string {
  return Object.entries(props)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ')
}

export function externalLinkProps(props: Record<string, unknown> | string): string {
  const _props = {
    target: '_blank',
    rel: 'noopener external',
    title: m['a11y.externalLink']({ text: '' }).trim()
  }
  return propsToAttrs(
    typeof props === 'string' ? { ..._props, href: props } : { ..._props, ...props }
  )
}
