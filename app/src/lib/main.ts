import { env } from '$env/dynamic/public'
import { localizeHref, setLocale, type Locale } from './i18n/runtime'

export type LocaleOption = {
  code: Locale
  short: string
  long: string
  name: string
}
type AnyLocale = (typeof ALL_LOCALES)[number]['code']

// Every language of the landing lives under this reserved prefix, French included,
// so no landing address can collide with the Instance paths of the platform
// (`/fr`, `/da`, ...), and an Instance could take `/en` later on.
export const LANG_PREFIX = '/lang'

// The arena is the `fr` Instance of the platform: same origin behind a reverse proxy
// by default, or a full URL when it is deployed apart.
export const ARENA_URL = env.PUBLIC_ARENA_URL || '/fr'
export const ALL_LOCALES = [
  { code: 'fr', short: 'FR', long: 'FR - Français', name: 'Français' },
  { code: 'en', short: 'EN', long: 'EN - English', name: 'English' },
  { code: 'da', short: 'DA', long: 'DA - Dansk', name: 'Dansk' }
] satisfies LocaleOption[]
// Internal links keep the visitor's language: `/about` becomes `/en/about` on English pages
// Always a bare path: behind a proxy Paraglide can return a full URL, which links treat as external (new tab)
export function localHref<T extends string>(path: T): T {
  const url = new URL(localizeHref(path), 'http://localhost')
  return (url.pathname + url.search + url.hash) as T
}

export const CONTACT_URL = 'contact@comparia.beta.gouv.fr'
export const LEADERBOARD_URL = `${ARENA_URL}/ranking`
export const GITHUB_URL = 'https://github.com/betagouv/languia'

// Fixed figures, as in the mockup: update them by hand when the datasets grow
export const DATASETS = [
  {
    locale: 'fr',
    id: 'ministere-culture/comparia-fr-arena',
    rows: 225_000,
    updated: '2026-12-13',
    // First French releases, split into three files (June 2025)
    earlier: [
      'ministere-culture/comparia-conversations',
      'ministere-culture/comparia-votes',
      'ministere-culture/comparia-reactions'
    ]
  },
  {
    locale: 'da',
    id: 'danish-foundation-models/ai-arenaen',
    rows: 5_664,
    updated: '2026-12-13',
    earlier: []
  }
] as const
export const DATASET_URL = `https://huggingface.co/datasets/${DATASETS[0].id}`
export const DATASET_ROWS = DATASETS[0].rows

export function onLocaleChange(locale: AnyLocale) {
  setLocale(locale as Locale)
}
