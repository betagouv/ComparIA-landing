<script lang="ts">
  import { localHref } from '$lib/main'
  import { resolve } from '$app/paths'
  import { SEOHead } from '$components'
  import { m } from '$lib/i18n/messages'

  const sections = [
    { href: localHref(resolve('/')), label: m['seo.titles.home']() },
    { href: localHref(resolve('/about')), label: m['seo.titles.product']() },
    { href: localHref(resolve('/faq')), label: m['seo.titles.faq']() },
    { href: localHref(resolve('/datasets')), label: m['seo.titles.datasets']() },
    {
      href: localHref(resolve('/news')),
      label: m['seo.titles.news'](),
      children: [{ href: localHref(resolve('/news/bnf')), label: m['seo.titles.bnf']() }]
    },
    { href: localHref(resolve('/duel')), label: m['seo.titles.duel']() }
  ]
</script>

<SEOHead title={m['seo.titles.sitemap']()} />

<main id="content" tabindex="-1" class="py-12 mx-auto w-full max-w-[1100px] px-4 lg:px-6">
  <h1 class="mb-4 font-serif text-4xl font-bold">{m['sitemap.title']()}</h1>
  <p class="mb-6 text-base text-grey-800">{m['sitemap.desc']()}</p>

  <ul class="space-y-2 list-disc ps-5">
    {#each sections as section (section.label)}
      <li>
        <a class="ads-link" href={section.href}>{section.label}</a>
        {#if section.children}
          <ul class="mt-2 space-y-2 list-disc ps-5">
            {#each section.children as child (child.href)}
              <li><a class="ads-link" href={child.href}>{child.label}</a></li>
            {/each}
          </ul>
        {/if}
      </li>
    {/each}
  </ul>
</main>
