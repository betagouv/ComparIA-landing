<script lang="ts">
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
  import { Button, Link, Nav } from '$ads'
  import type { IconClass } from '$ads/components/icon/icon'
  import type { ExternalHref } from '$ads/components/link/link'
  import type { NavLink } from '$ads/components/link/nav'
  import { m } from '$lib/i18n/messages'
  import { getLocale } from '$lib/i18n/runtime'
  import { ARENA_URL, DATASET_ROWS, DATASET_URL, LEADERBOARD_URL, localHref } from '$lib/main'
  import { LanguageSelector } from '.'

  let menuOpen = $state(false)

  const rowsLabel = new Intl.NumberFormat(getLocale(), {
    notation: 'compact',
    maximumFractionDigits: 0
  })
    .format(DATASET_ROWS)
    // "225K" -> "225 k", as in the mockup
    .replace(/(\d)\s?([a-zA-Z]+)$/, '$1 $2')
    .toLowerCase()

  const links = $derived<(NavLink & { icon: IconClass })[]>([
    {
      href: localHref(resolve('/')),
      text: m['header.nav.home'](),
      icon: 'i-lu-house',
      isCurrent: () => page.route.id === '/'
    },
    {
      href: localHref(resolve('/about')),
      text: m['header.nav.about'](),
      icon: 'i-lu-info',
      isCurrent: () => page.route.id === '/about'
    },
    {
      href: localHref(resolve('/datasets')),
      text: m['header.nav.datasets'](),
      icon: 'i-lu-database',
      isCurrent: () => page.route.id === '/datasets'
    },
    {
      // The arena serves the leaderboard: same origin behind the proxy, or a full URL
      href: LEADERBOARD_URL as ExternalHref,
      text: m['header.nav.leaderboard'](),
      icon: 'i-lu-trophy'
    }
  ])

  // Close the mobile menu when the page changes
  $effect(() => {
    void page.url.pathname
    menuOpen = false
  })

  // Close it too when the window grows wide enough for the full nav
  $effect(() => {
    const wide = matchMedia('(min-width: 62em)')
    const close = () => wide.matches && (menuOpen = false)
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  })
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key !== 'Escape' || !menuOpen) return
    menuOpen = false
    document.querySelector<HTMLElement>('[aria-controls="mobile-menu"]')?.focus()
  }}
/>

<header id="main-header" class="bg-white sticky top-0 z-50 shadow-[0_1px_6px_rgb(0_0_0/0.06)]">
  <div
    class="gap-4 px-4 lg:gap-3 xl:ps-2.5 xl:pe-0 py-[17px] mx-auto flex max-w-[1240px] items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr]"
  >
    <a
      href={localHref(resolve('/'))}
      title={m['header.homeTitle']()}
      class="gap-2 focusable flex shrink-0 items-center rounded-lg xl:justify-self-start"
    >
      <img src="/orgs/comparia.svg" alt="" width="28" height="28" class="size-7" />
      <span class="font-serif text-lg font-bold">{m['header.title']()}</span>
    </a>

    <div class="gap-4 xl:gap-8 lg:flex hidden items-center">
      <Nav
        {links}
        inline
        aria-label={m['header.menu']()}
        class="[&_a]:font-medium [&_a]:gap-1 [&_a]:py-1 [&_a_span]:size-3.5 [&_a_span]:hidden xl:[&_a_span]:inline-block [&_a]:px-2 xl:[&_a]:px-2.5 [&_ul]:gap-1 xl:[&_ul]:gap-[35px]"
      >
        {#snippet content(link)}{link.text}{/snippet}
      </Nav>
      <!-- eslint-disable svelte/no-navigation-without-resolve -- external link -->
      <a
        href={DATASET_URL}
        target="_blank"
        rel="noopener external"
        title={m['header.datasetRows']({ count: DATASET_ROWS.toLocaleString(getLocale()) })}
        class="gap-1.5 text-sm font-semibold focusable flex items-center rounded-lg"
      >
        <span class="i-ai-huggingface-color size-5" aria-hidden="true"></span>
        {rowsLabel}
        <span class="i-lu-arrow-up-right size-4 text-primary" aria-hidden="true"></span>
        <span class="sr-only">{m['a11y.newWindow']()}</span>
      </a>
      <!-- eslint-enable svelte/no-navigation-without-resolve -->
    </div>

    <div class="gap-2 flex items-center xl:justify-self-end">
      <LanguageSelector class="sm:block hidden" compact />
      <Link
        button
        size="sm"
        href={ARENA_URL as `https://${string}`}
        hideExternalIcon
        icon="i-lu-circle-plus"
        text={m['header.startDiscussion']()}
        class="sm:inline-flex px-2.5 text-[13px] hidden h-9 whitespace-nowrap"
      />
      <Button
        variant="tertiary"
        size="sm"
        iconOnly
        icon={menuOpen ? 'i-lu-x' : 'i-lu-menu'}
        text={menuOpen ? m['header.closeMenu']() : m['header.openMenu']()}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onclick={() => (menuOpen = !menuOpen)}
        class="lg:hidden"
      />
    </div>
  </div>

  <div id="mobile-menu" hidden={!menuOpen} class="border-grey-300 px-4 pb-4 lg:hidden border-t">
    <Nav {links} aria-label={m['header.menu']()} class="py-2" />
    <div class="gap-2 pt-2 flex flex-wrap items-center">
      <LanguageSelector />
      <Link
        button
        size="sm"
        href={ARENA_URL as `https://${string}`}
        hideExternalIcon
        icon="i-lu-circle-plus"
        text={m['header.startDiscussion']()}
      />
    </div>
  </div>
</header>
