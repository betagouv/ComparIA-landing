import { redirect } from '@sveltejs/kit'
import { localHref } from '$lib/main'

// About Us moved to /about: keep old links working
export function load() {
  redirect(301, localHref('/about'))
}
