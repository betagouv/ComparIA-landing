import { redirect } from '@sveltejs/kit'
import { localHref } from '$lib/main'

// The old About Us tabs became sections of /about, and the FAQ its own page
const TARGETS: Record<string, string> = {
  comparator: '/about#challenges',
  problem: '/about#challenges',
  community: '/about#partners',
  partners: '/about#partners',
  history: '/about#origins',
  faq: '/faq'
}

export function load({ params }) {
  redirect(301, localHref(TARGETS[params.tab] ?? '/about'))
}
