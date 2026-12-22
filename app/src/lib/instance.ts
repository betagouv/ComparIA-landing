import { env } from '$env/dynamic/public'

// Each country with its own arena; everyone else goes to the French one for now
const INSTANCES_URL = env.PUBLIC_INSTANCES_URL || 'https://amphitheatre.ai'
const DEFAULT_INSTANCE = 'fr'

// The device's time zone tells us the country without asking a third party for the visitor's IP
const INSTANCE_BY_TIMEZONE: Record<string, string> = {
  'Europe/Paris': 'fr',
  'Europe/Copenhagen': 'dk',
  'Atlantic/Faroe': 'dk'
}

export function detectInstance(): string {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  return INSTANCE_BY_TIMEZONE[timeZone] ?? DEFAULT_INSTANCE
}

// Kept from the landing's own address: `c` names a partner cohort (Pix sends
// `?c=pix`), which the arena records with each conversation.
const FORWARDED_PARAMS = ['c']

export function instanceUrl(
  prompt: string,
  instance = detectInstance(),
  current: URLSearchParams = new URLSearchParams()
): string {
  const url = new URL(`${INSTANCES_URL}/${instance}`)
  for (const name of FORWARDED_PARAMS) {
    const value = current.get(name)
    if (value) url.searchParams.set(name, value)
  }
  if (prompt) url.searchParams.set('prompt', prompt)
  return url.href
}
