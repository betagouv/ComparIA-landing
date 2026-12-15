<script lang="ts">
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
  import { ThemeSelector } from '$ads'
  import { m } from '$lib/i18n/messages'
  import { ARENA_URL, LEADERBOARD_URL, localHref } from '$lib/main'
  import { externalLinkProps, sanitize } from '$lib/utils'

  // `external` links open in a new tab and carry the external-link icon, as in the mockup
  type FooterLink = { href: string; text: string; external?: boolean }

  const arena = (path: string) => `${ARENA_URL}${path}`

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: m['footer.columns.platform'](),
      links: [
        { href: localHref(resolve('/')), text: m['footer.nav.home']() },
        { href: localHref(resolve('/about')), text: m['footer.nav.about']() },
        { href: localHref(resolve('/datasets')), text: m['footer.nav.datasets']() },
        { href: localHref(resolve('/faq')), text: m['footer.nav.faq']() },
        { href: LEADERBOARD_URL, text: m['footer.nav.leaderboard']() },
        { href: localHref(resolve('/news')), text: m['footer.nav.news']() },
        { href: localHref(resolve('/plan-du-site')), text: m['footer.nav.sitemap']() }
      ]
    },
    {
      title: m['footer.columns.legal'](),
      links: [
        { href: arena('/legal_notice'), text: m['footer.links.legal'](), external: true },
        { href: arena('/terms'), text: m['footer.links.tos'](), external: true },
        { href: arena('/privacy_policy'), text: m['footer.links.privacy'](), external: true },
        { href: arena('/accessibility'), text: m['footer.links.accessibility'](), external: true }
      ]
    },
    {
      title: m['footer.columns.resources'](),
      links: [
        {
          href: 'https://github.com/betagouv/languia',
          text: m['footer.links.sources'](),
          external: true
        },
        { href: arena('/ecodesign'), text: m['footer.links.rgesn'](), external: true },
        {
          href: 'https://arene.comparia.beta.gouv.fr/statistics',
          text: m['footer.impact'](),
          external: true
        },
        {
          href: 'https://github.com/etalab/licence-ouverte/blob/master/LO.md',
          text: m['footer.license.short'](),
          external: true
        }
      ]
    }
  ]
</script>

<section
  aria-labelledby="help-us-title"
  class={[
    'border-grey-300 px-4 py-12 lg:ps-14 lg:pe-16 mx-auto w-full max-w-[1240px]',
    // Pages framed with side borders carry them down to the footer
    ['/', '/about', '/datasets', '/faq'].includes(page.route.id ?? '') && 'lg:border-x'
  ]}
  style="background: radial-gradient(55% 70% at 0% 0%, var(--color-sky-100), transparent), radial-gradient(55% 70% at 100% 100%, var(--color-sky-100), transparent), var(--color-white)"
>
  <div class="border-grey-300 bg-white px-6 pt-[30px] pb-7 shadow-xs rounded-xl border">
    <h2 id="help-us-title" class="font-serif text-lg font-bold">{m['footer.helpUs']()}</h2>
    <p class="mt-3.5 text-[15px] text-grey-900 max-w-[592px] leading-[19px] [&_a]:ads-link">
      {@html sanitize(
        m['footer.helpText']({
          formLinkProps: externalLinkProps('https://adtk8x51mbw.eu.typeform.com/to/duuGRyEX')
        })
      )}
    </p>
  </div>
</section>

<footer id="main-footer" tabindex="-1" class="border-grey-300 bg-white border-t">
  <div
    class="gap-10 px-4 pt-[31px] pb-[75px] lg:px-14 lg:grid-cols-[3fr_2fr_2fr_2fr] xl:grid-cols-[360px_199px_199px_minmax(0,1fr)] lg:gap-8 mx-auto grid max-w-[1240px]"
  >
    <div class="gap-[42px] flex flex-col items-start">
      <div>
        <a
          href="https://www.digitalpublicgoods.net/r/comparia"
          target="_blank"
          rel="noopener external"
          class="focusable inline-block rounded-lg"
        >
          <img
            loading="lazy"
            decoding="async"
            src="/orgs/dpg.webp"
            alt="Digital Public Goods Alliance"
            class="max-h-[47px]"
          />
          <span class="sr-only">{m['a11y.newWindow']()}</span>
        </a>
        <p class="mt-2 text-sm text-grey-900 max-w-[300px]">{m['footer.dpg']()}</p>
      </div>
      <div>
        <img
          loading="lazy"
          decoding="async"
          src="/orgs/alt-edic-full.webp"
          alt="ALT-EDIC"
          width="130"
          height="32"
          class="h-auto w-[130px] dark:bg-[#fff]"
        />
        <p class="mt-2 text-sm text-grey-900 max-w-[300px]">{m['footer.altedic']()}</p>
      </div>
      <div class="[&_button]:text-xs [&_button]:px-3 [&_button]:h-[38px]">
        <ThemeSelector />
      </div>
    </div>

    {#each columns as column (column.title)}
      <nav aria-label={column.title}>
        <p class="mb-2.5 text-base font-semibold text-grey-900">{column.title}</p>
        <!-- Taller rows on touch screens so each link is easy to tap -->
        <ul class="gap-[9px] flex flex-col pointer-coarse:gap-1 pointer-coarse:[&_a]:py-1.5">
          {#each column.links as link (link.href)}
            <li>
              <!-- eslint-disable svelte/no-navigation-without-resolve -- hrefs are resolved in `columns` or external -->
              <a
                href={link.href}
                class="gap-1.5 text-sm text-grey-900 focusable flex w-fit items-center rounded-sm leading-5 hover:underline"
                {...link.external
                  ? {
                      target: '_blank',
                      rel: 'noopener external'
                    }
                  : {}}
              >
                {link.text}
                {#if link.external}
                  <span class="i-lu-external-link size-4" aria-hidden="true"></span>
                  <span class="sr-only">{m['a11y.newWindow']()}</span>
                {/if}
              </a>
              <!-- eslint-enable svelte/no-navigation-without-resolve -->
            </li>
          {/each}
        </ul>
      </nav>
    {/each}
  </div>
</footer>
