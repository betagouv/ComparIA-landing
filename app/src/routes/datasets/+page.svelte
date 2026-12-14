<script lang="ts">
  import { resolve } from '$app/paths'
  import { Link } from '$ads'
  import type { ExternalHref } from '$ads/components/link/link'
  import { SEOHead } from '$components'
  import { card, pageFrame, SectionIntro, sectionPad } from '$components/page'
  import { m } from '$lib/i18n/messages'
  import { getLocale } from '$lib/i18n/runtime'
  import { CONTACT_URL, DATASETS, localHref } from '$lib/main'
  import { externalLinkProps, sanitize } from '$lib/utils'

  const locale = getLocale()
  const languageNames = new Intl.DisplayNames(locale, { type: 'language' })
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long' })
  const hf = (id: string) => `https://huggingface.co/datasets/${id}` as ExternalHref

  const datasets = DATASETS.map((dataset) => {
    const name = languageNames.of(dataset.locale) ?? dataset.locale
    return {
      ...dataset,
      language: name.charAt(0).toUpperCase() + name.slice(1),
      href: hf(dataset.id),
      rows: m['datasets.list.rows']({ count: dataset.rows.toLocaleString(locale) }),
      earlier: dataset.earlier.map((id) => ({ name: id.split('/')[1], href: hf(id) })),
      updated: m['datasets.list.updated']({ date: dateFormat.format(new Date(dataset.updated)) })
    }
  })

  const contents = (
    [
      { key: 'conversations', icon: 'i-lu-messages-square' },
      { key: 'votes', icon: 'i-lu-vote' },
      { key: 'reactions', icon: 'i-lu-thumbs-up' },
      { key: 'privacy', icon: 'i-lu-shield-check' }
    ] as const
  ).map(({ key, icon }) => ({
    icon,
    title: m[`datasets.content.${key}.title`](),
    desc: m[`datasets.content.${key}.desc`]()
  }))

  const bunkaCards = (
    [
      {
        i18nKey: 'conversations',
        src: '/datasets/bunka-visualisation.webp',
        link: 'https://app.bunka.ai/datasets/569'
      },
      {
        i18nKey: 'analyze',
        src: '/datasets/bunka-analyse.webp',
        link: 'https://bunka.ai/fr/articles/french-ai-usage-study'
      }
    ] as const
  ).map(({ i18nKey, ...card }) => ({
    ...card,
    linkTitle: m[`datasets.reuse.bunka.${i18nKey}.title`](),
    desc: m[`datasets.reuse.bunka.${i18nKey}.desc`]()
  }))
</script>

<SEOHead title={m['seo.titles.datasets']()} />

<main id="content" class={pageFrame}>
  <section
    class="border-grey-300 px-6 pt-16 pb-12 lg:px-14 border-b text-center"
    style="background: radial-gradient(ellipse 700px 360px at 50% 0%, color-mix(in srgb, var(--color-grey-100) 60%, var(--color-white)), var(--color-white))"
  >
    <h1 class="font-serif text-[37px] leading-tight font-bold text-grey-950">
      {m['datasets.title']()}
    </h1>
    <p class="mt-3 text-base text-grey-900 mx-auto max-w-[680px] [&_a]:ads-link">
      {@html sanitize(
        m['datasets.access.desc']({
          linkProps: externalLinkProps('https://www.data.gouv.fr/datasets/compar-ia/')
        })
      )}
    </p>
  </section>

  <!-- ONE DATASET PER LANGUAGE -->
  <section class={['border-grey-300 border-b', sectionPad]}>
    <SectionIntro tag={m['datasets.title']()} title={m['datasets.list.title']()} />
    <ul class="mt-10 gap-6 md:grid-cols-2 lg:grid-cols-3 grid">
      {#each datasets as dataset (dataset.id)}
        <li class={[card, 'p-6 flex flex-col']}>
          <p class="font-serif text-xl font-bold">{dataset.language}</p>
          <p class="mt-4 gap-2 text-xs text-grey-900 flex items-center font-mono">
            <span class="i-ai-huggingface-color size-4" aria-hidden="true"></span>
            {dataset.id}
          </p>
          <p class="mt-3 text-sm font-semibold">{dataset.rows}</p>
          <p class="text-sm text-grey-700">{dataset.updated}</p>
          <Link href={dataset.href} target="_blank" text="Hugging Face" class="mt-6 text-sm" />
          {#if dataset.earlier.length}
            <p class="mt-6 text-xs text-grey-700">{m['datasets.list.earlier']()}</p>
            <ul class="mt-1 gap-x-3 gap-y-1 text-xs flex flex-wrap">
              {#each dataset.earlier as item (item.name)}
                <li><Link href={item.href} target="_blank" text={item.name} /></li>
              {/each}
            </ul>
          {/if}
        </li>
      {/each}
      <li class="p-6 border-grey-300 bg-grey-50 flex flex-col rounded-xl border border-dashed">
        <p class="font-serif text-xl font-bold">{m['datasets.list.missing.title']()}</p>
        <p class="mt-2 text-sm text-grey-900">{m['datasets.list.missing.desc']()}</p>
        <Link
          href={localHref(`${resolve('/about')}#deploy` as '/about')}
          text={m['datasets.list.missing.cta']()}
          icon="i-lu-arrow-right"
          iconPos="end"
          class="mt-auto pt-6 text-sm"
        />
      </li>
    </ul>
  </section>

  <!-- WHAT THE DATA CONTAINS -->
  <section
    class={['border-grey-300 border-b', sectionPad]}
    style="background: radial-gradient(55% 60% at 0% 0%, var(--color-primary-50), transparent), radial-gradient(55% 60% at 100% 100%, var(--color-primary-50), transparent), color-mix(in srgb, var(--color-sky-50) 50%, var(--color-white))"
  >
    <SectionIntro tag={m['datasets.title']()} title={m['datasets.content.title']()} />
    <ul class="mt-10 gap-5 md:grid-cols-2 xl:grid-cols-4 grid">
      {#each contents as item (item.title)}
        <li class={[card, 'p-5']}>
          <span
            class="size-8 bg-primary-100 text-primary flex items-center justify-center rounded-lg"
            aria-hidden="true"
          >
            <span class={[item.icon, 'size-4']}></span>
          </span>
          <h3 class="mt-4 text-base font-bold">{item.title}</h3>
          <p class="mt-2 text-sm text-grey-800 leading-snug">{item.desc}</p>
        </li>
      {/each}
    </ul>
  </section>

  <section class={sectionPad}>
    <h2 class="mb-4 font-serif text-3xl font-extrabold text-center">
      {m['datasets.reuse.title']()}
    </h2>
    <p class="mb-10 px-10 text-sm md:text-base text-grey-800 text-center">
      {m['datasets.reuse.desc']()}
    </p>

    <div class="border-grey-300 bg-grey-100 p-5 md:p-10 rounded-2xl border">
      <div class="pb-8 md:flex">
        <img
          loading="lazy"
          decoding="async"
          src="/datasets/bunka-ai-logo.webp"
          class="mb-2 rounded-2xl md:mr-8 md:mb-0 block h-[100px] w-[100px] shrink-0"
          alt="Bunka.ai"
        />
        <p class="text-sm md:text-base">{m['datasets.reuse.bunka.desc']()}</p>
      </div>

      <div>
        <div class="gap-5 md:grid-cols-2 md:grid-rows-1 md:gap-10 grid">
          {#each bunkaCards as card, i (i)}
            <div class="bg-grey-50 px-3 py-5 md:px-10 md:py-8 flex flex-col rounded-xl">
              <div class="px-2 md:p-0">
                <img
                  loading="lazy"
                  decoding="async"
                  src={card.src}
                  class="h-auto block w-full"
                  alt=""
                  aria-hidden="true"
                />
                <p class="py-5 text-sm text-grey-800">{card.desc}</p>
              </div>
              <Link
                button
                href={card.link}
                text={card.linkTitle}
                class="mt-auto w-full text-center"
              />
            </div>
          {/each}
        </div>

        <div class="mt-9 text-center">
          <Link
            href="https://bunka.ai/fr/articles/french-ai-usage-study"
            text={m['datasets.reuse.bunka.method']()}
            class="text-center"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section class={['border-grey-300 border-t text-center', sectionPad]}>
    <h2 class="font-serif text-3xl font-extrabold">{m['datasets.contact.title']()}</h2>
    <p class="mt-3 text-base text-grey-900">{m['datasets.access.catch']()}</p>
    <Link
      button
      variant="secondary"
      size="sm"
      href={`mailto:${CONTACT_URL}` as ExternalHref}
      text={m['datasets.access.share']()}
      icon="i-lu-mail"
      class="mt-6 px-2.5 gap-2 text-[13px] h-8"
    />
  </section>
</main>
