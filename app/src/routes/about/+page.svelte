<script lang="ts">
  import { Icon, Link } from '$ads'
  import type { ExternalHref } from '$ads/components/link/link'
  import { SEOHead } from '$components'
  import { card, CheckList, pageFrame, SectionIntro, sectionPad } from '$components/page'
  import { m } from '$lib/i18n/messages'
  import { getLocale } from '$lib/i18n/runtime'
  import { ARENA_URL, GITHUB_URL } from '$lib/main'
  import { sanitize } from '$lib/utils'
  import DeployForm from './DeployForm.svelte'
  import Timeline from './Timeline.svelte'

  const languageNames = new Intl.DisplayNames(getLocale(), { type: 'language' })
  const languageName = (code: string) => {
    const name = languageNames.of(code) ?? code
    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  // One arena per language, each run with a public partner in its country
  const arenas = [
    {
      lang: 'fr',
      partners: 'Ministère de la Culture, DINUM',
      href: ARENA_URL,
      logos: [{ src: '/orgs/minicult.svg', alt: 'Ministère de la Culture', class: 'h-16' }]
    },
    {
      lang: 'da',
      partners: 'Danish Foundation Models, Digitaliseringsstyrelsen',
      href: 'https://ai-arenaen.dk',
      logos: [
        {
          src: '/orgs/da-light.webp',
          alt: 'Danish Foundation Models, Digitaliseringsstyrelsen',
          class: 'h-10 dark:hidden'
        },
        {
          src: '/orgs/da-dark.webp',
          alt: 'Danish Foundation Models, Digitaliseringsstyrelsen',
          class: 'h-10 hidden dark:block'
        }
      ]
    }
  ]

  const challenges = (
    [
      { key: 'bias', icon: 'i-lu-globe', tile: 'bg-yellow-200 text-yellow-600' },
      { key: 'pluralism', icon: 'i-lu-blend', tile: 'bg-primary-100 text-primary' },
      { key: 'impacts', icon: 'i-lu-leaf', tile: 'bg-green-100 text-green-600' },
      { key: 'thinking', icon: 'i-lu-messages-square', tile: 'bg-orange-100 text-orange-500' }
    ] as const
  ).map(({ key, ...rest }) => ({
    ...rest,
    title: m[`product.comparator.challenges.${key}.title`](),
    desc: m[`product.comparator.challenges.${key}.desc`]()
  }))

  const countryBrings = (['1', '2', '3', '4'] as const).map((i) =>
    m[`about.deploy.country.items.${i}`]()
  )
  const altedicBrings = (['1', '2', '3', '4'] as const).map((i) =>
    m[`about.deploy.altedic.items.${i}`]()
  )
</script>

<SEOHead title={m['seo.titles.product']()} />

<main id="content" class={pageFrame}>
  <!-- INTRO -->
  <section
    class="border-grey-300 px-6 pt-16 pb-12 lg:px-14 border-b text-center"
    style="background: radial-gradient(ellipse 700px 360px at 50% 0%, color-mix(in srgb, var(--color-grey-100) 60%, var(--color-white)), var(--color-white))"
  >
    <h1 class="font-serif text-[37px] leading-tight font-bold text-grey-950">
      {m['about.title']()}
    </h1>
    <p class="mt-3 text-base text-grey-900 mx-auto max-w-[620px]">{m['about.intro']()}</p>
  </section>

  <!-- ALT-EDIC -->
  <section
    id="alt-edic"
    class={[
      'border-grey-300 gap-10 lg:grid-cols-2 grid scroll-mt-24 items-center border-b',
      sectionPad
    ]}
  >
    <div>
      <SectionIntro tag={m['about.tags.altedic']()} title={m['about.altedic.title']()} />
      <p class="mt-4 text-base text-grey-900 max-w-[560px] leading-snug [&_strong]:font-semibold">
        {@html sanitize(m['home.who.operator']())}
      </p>
    </div>
    <div
      class="p-10 flex items-center justify-center rounded-xl"
      style="background: radial-gradient(55% 60% at 0% 0%, var(--color-primary-50), transparent), radial-gradient(55% 60% at 100% 100%, var(--color-primary-50), transparent), color-mix(in srgb, var(--color-sky-50) 50%, var(--color-white))"
    >
      <div class={[card, 'px-10 py-8']}>
        <img
          src="/orgs/alt-edic-full.webp"
          alt="Alliance for Language Technologies (ALT-EDIC)"
          width="240"
          height="59"
          class="h-auto w-[240px] dark:bg-[#fff]"
        />
      </div>
    </div>
  </section>

  <!-- PARTNERS -->
  <section id="partners" class={['border-grey-300 scroll-mt-24 border-b', sectionPad]}>
    <SectionIntro
      tag={m['about.tags.partners']()}
      variant="orange"
      title={m['about.partners.title']()}
      desc={m['about.partners.desc']()}
    />

    <ul class="mt-10 gap-6 md:grid-cols-2 grid">
      {#each arenas as arena (arena.lang)}
        <li class={[card, 'p-6 gap-5 flex flex-col']}>
          <div>
            <p class="text-xs text-grey-700">{m['about.partners.language']()}</p>
            <p class="font-serif text-xl font-bold">{languageName(arena.lang)}</p>
          </div>
          <div class="gap-6 flex min-h-16 flex-wrap items-center">
            {#each arena.logos as logo (logo.src)}
              <img
                loading="lazy"
                decoding="async"
                src={logo.src}
                alt={logo.alt}
                class={['w-auto', logo.class]}
              />
            {/each}
          </div>
          <p class="text-sm text-grey-900">{arena.partners}</p>
          <Link
            href={arena.href as ExternalHref}
            target="_blank"
            text={m['about.partners.open']()}
            class="mt-auto text-sm"
          />
        </li>
      {/each}
    </ul>
  </section>

  <!-- ORIGINS -->
  <section id="origins" class={['border-grey-300 scroll-mt-24 border-b', sectionPad]}>
    <SectionIntro
      tag={m['about.tags.origins']()}
      variant="yellow"
      title={m['about.origins.title']()}
      desc={m['about.origins.desc']()}
    />
    <p class="mt-4 text-base text-grey-900 max-w-[560px] leading-snug">
      {m['home.who.origin']()}
    </p>

    <h3 class="mt-12 mb-6 text-lg font-bold">{m['product.history.title']()}</h3>
    <Timeline />
  </section>

  <!-- CHALLENGES -->
  <section id="challenges" class={['border-grey-300 scroll-mt-24 border-b', sectionPad]}>
    <SectionIntro
      tag={m['about.tags.challenges']()}
      title={m['about.challenges.title']()}
      desc={m['product.comparator.challenges.title']()}
    />
    <ul class="mt-10 gap-5 md:grid-cols-2 xl:grid-cols-4 grid">
      {#each challenges as item (item.title)}
        <li class={[card, 'p-5']}>
          <span
            class={['size-8 flex items-center justify-center rounded-lg', item.tile]}
            aria-hidden="true"
          >
            <Icon icon={item.icon} size="sm" />
          </span>
          <h3 class="mt-4 text-base font-bold">{item.title}</h3>
          <p class="mt-2 text-sm text-grey-800 leading-snug">{item.desc}</p>
        </li>
      {/each}
    </ul>
  </section>

  <!-- DEPLOY YOUR ARENA -->
  <section
    id="deploy"
    class={['scroll-mt-24', sectionPad]}
    style="background: radial-gradient(55% 60% at 0% 0%, color-mix(in srgb, var(--color-orange-100) 65%, transparent), transparent), radial-gradient(55% 60% at 100% 100%, color-mix(in srgb, var(--color-orange-100) 65%, transparent), transparent), var(--color-white)"
  >
    <SectionIntro
      tag={m['about.tags.deploy']()}
      title={m['about.deploy.title']()}
      desc={m['about.deploy.desc']()}
    />

    <div class="mt-10 gap-6 lg:grid-cols-[1fr_1fr_1.3fr] grid items-start">
      <div class={[card, 'p-6']}>
        <h3 class="text-base font-bold">{m['about.deploy.country.title']()}</h3>
        <CheckList items={countryBrings} color="orange" class="mt-5" />
      </div>
      <div class={[card, 'p-6']}>
        <h3 class="text-base font-bold">{m['about.deploy.altedic.title']()}</h3>
        <CheckList items={altedicBrings} class="mt-5" />
        <Link
          href={GITHUB_URL}
          target="_blank"
          text={m['about.deploy.github']()}
          icon="i-lu-github"
          class="mt-6 text-sm"
        />
      </div>
      <DeployForm />
    </div>
  </section>
</main>
