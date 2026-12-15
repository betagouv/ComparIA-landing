import { env } from '$env/dynamic/private'
import { getLocale } from '$lib/i18n/runtime'
import { fail } from '@sveltejs/kit'
import type { Actions } from './$types'

// The home page is the one address Paraglide localizes with a trailing slash
// (`/lang/fr/`), so keep it: without this SvelteKit would 308 it to `/lang/fr`.
export const trailingSlash = 'always'

// Brevo (ex-Sendinblue) subscription form for the Amphitheatre newsletter
const BREVO_FORM_URL =
  env.BREVO_FORM_URL ||
  'https://39f1ee9c.sibforms.com/serve/MUIFAFIcinzevyKELqib_8_74-GHUFTg0F8GFNw_sn94ZsJJlyK4r388-WVGhl75ORdDwcHPGXr_vuSwfLPe-AIgqPOudtcMgPYmzJ16hUxtvQsOILXGFlhbImshQ2zKlc4dGm8G949hgpHwMVNDb1TBpVQYc-_xdPwAKoM2hkUGxJuGxVgY5YFACSmNo1fHtaZ6jY5XjFAeZzrL5w=='

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const actions: Actions = {
  newsletter: async ({ request, fetch }) => {
    const data = await request.formData()
    const email = String(data.get('email') ?? '').trim()
    const consent = data.get('consent') === 'on'
    // Hidden field people never see: bots fill it in
    if (String(data.get('website') ?? '') !== '') return { newsletter: 'success' as const }

    if (!EMAIL_RE.test(email) || !consent) {
      return fail(400, { newsletter: 'invalid' as const, email })
    }

    const body = new URLSearchParams({
      EMAIL: email,
      OPT_IN: '1',
      email_address_check: '',
      locale: getLocale() === 'fr' ? 'fr' : 'en'
    })

    try {
      const res = await fetch(BREVO_FORM_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json'
        },
        body,
        signal: AbortSignal.timeout(8000)
      })
      const json = await res.json().catch(() => null)
      if (!res.ok || json?.success === false) {
        console.error('Brevo subscription failed', res.status, json?.errors ?? '')
        return fail(502, { newsletter: 'error' as const, email })
      }
      return { newsletter: 'success' as const }
    } catch (err) {
      console.error('Brevo subscription failed', err)
      return fail(502, { newsletter: 'error' as const, email })
    }
  }
}
