import { describe, expect, it, vi } from 'vitest'

vi.mock('$env/dynamic/public', () => ({ env: {} }))

const { instanceUrl } = await import('./instance')

describe('instanceUrl', () => {
  it('sends the prompt to the chosen arena', () => {
    expect(instanceUrl('Bonjour ?', 'fr')).toBe('https://amphitheatre.ai/fr?prompt=Bonjour+%3F')
  })

  it('keeps the Pix cohort from the landing address', () => {
    expect(instanceUrl('Bonjour', 'fr', new URLSearchParams('c=pix&utm_source=x'))).toBe(
      'https://amphitheatre.ai/fr?c=pix&prompt=Bonjour'
    )
  })

  it('adds nothing when the landing address has no cohort', () => {
    expect(instanceUrl('Hej', 'dk', new URLSearchParams('c='))).toBe(
      'https://amphitheatre.ai/dk?prompt=Hej'
    )
  })

  it('sends Danish time zones to the dk arena', () => {
    vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
      timeZone: 'Europe/Copenhagen'
    } as Intl.ResolvedDateTimeFormatOptions)
    expect(instanceUrl('Hej')).toBe('https://amphitheatre.ai/dk?prompt=Hej')
    vi.restoreAllMocks()
  })
})
