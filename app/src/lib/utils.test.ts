import { describe, expect, it } from 'vitest'
import { sanitize } from './utils'

describe('sanitize', () => {
  it('keeps the tags and attributes our translations use', () => {
    const html =
      '<p>Hi <strong>you</strong>, <em>see</em> <a href="https://a.org" target="_blank" rel="noopener">this</a><br/><span class="text-primary">!</span></p><ul><li>one</li></ul>'
    expect(sanitize(html)).toBe(
      '<p>Hi <strong>you</strong>, <em>see</em> <a href="https://a.org" target="_blank" rel="noopener">this</a><br><span class="text-primary">!</span></p><ul><li>one</li></ul>'
    )
  })

  it('accepts single-quoted attributes', () => {
    expect(sanitize("<a target='_blank' href='https://a.org'>x</a>")).toBe(
      '<a target="_blank" href="https://a.org">x</a>'
    )
  })

  it('drops unknown tags, event handlers and script links', () => {
    expect(sanitize('<script>alert(1)</script><img src=x onerror="alert(1)">ok')).toBe('alert(1)ok')
    expect(sanitize('<a href="javascript:alert(1)" onclick="x()">x</a>')).toBe('<a>x</a>')
    expect(sanitize('<span class="a" style="color:red">x</span>')).toBe('<span class="a">x</span>')
  })

  it('removes links when asked', () => {
    expect(sanitize('<a href="/faq">FAQ</a> <strong>b</strong>', false)).toBe(
      'FAQ <strong>b</strong>'
    )
  })
})
