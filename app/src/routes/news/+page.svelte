<script lang="ts">
  import { Badge, Button, CheckboxGroup, Icon, Link } from '$ads'
  import type { BadgeVariant } from '$ads/components/badge/badge'
  import type { IconClass } from '$ads/components/icon/icon'
  import SeoHead from '$components/SEOHead.svelte'
  import { m } from '$lib/i18n/messages'
  import { localHref } from '$lib/main'
  import data from '$lib/news.json'

  type NewsKind = (typeof NEWS_KINDS)[number]
  type News = {
    kind: NewsKind
    subKind: string
    title: string
    desc: string
    imgSrc: string
    date?: number
    linkLabel?: string
    href?: string
    pinned?: boolean
  }
  type SubKindId =
    | 'comparia'
    | 'blog'
    | 'kit'
    | 'podcast'
    | 'webinar'
    | 'event'
    | 'workshop'
    | 'panel'
    | 'analyze'
    | 'press'
    | 'video'
  type Sub = {
    title: string
    variant: BadgeVariant
    icon: IconClass
    subKinds: { id: string; label: string; linkLabel?: string }[]
  }

  const NEWS_KINDS = ['resource', 'talk', 'media'] as const
  const subKind = (id: SubKindId, linkLabel?: string) => ({
    id,
    label: m[`news.subKinds.${id}`](),
    linkLabel
  })
  const SUBKINDS: Record<NewsKind, Sub> = {
    resource: {
      title: m['news.kinds.resource'](),
      variant: 'primary',
      icon: 'i-lu-book-open',
      subKinds: [subKind('comparia'), subKind('blog'), subKind('kit')]
    },
    talk: {
      title: m['news.kinds.talk'](),
      variant: 'purple',
      icon: 'i-lu-mic',
      subKinds: [
        subKind('podcast', m['news.links.podcast']()),
        subKind('webinar', m['news.links.webinar']()),
        subKind('event'),
        subKind('workshop'),
        subKind('panel')
      ]
    },
    media: {
      title: m['news.kinds.media'](),
      variant: 'green',
      icon: 'i-lu-megaphone',
      subKinds: [
        subKind('analyze'),
        subKind('press', m['news.links.press']()),
        subKind('video', m['news.links.video']())
      ]
    }
  }

  const news = (data as News[]).map((n) => ({
    ...n,
    // Pages of this site keep the visitor's language
    href: n.href?.startsWith('/') ? localHref(n.href) : (n.href ?? '#'),
    linkLabel:
      n.linkLabel ??
      SUBKINDS[n.kind].subKinds.find((sk) => sk.id === n.subKind)?.linkLabel ??
      m['news.discover'](),
    date: n.date ? new Date(n.date * 1000) : null
  }))

  const filters = NEWS_KINDS.map((k) => ({
    id: k,
    ...SUBKINDS[k],
    legend: SUBKINDS[k].title,
    options: SUBKINDS[k].subKinds
      .map((k) => ({
        choice: k.id,
        label: k.label,
        count: news.filter((n) => n.subKind === k.id).length
      }))
      .filter((opt) => opt.count > 0)
      .map(({ count, ...opt }) => ({ ...opt, label: `${opt.label} (${count})` }))
  }))

  const sortingOptions = [
    { value: 'date-desc', label: m['news.sort.dateDesc']() },
    { value: 'kind-asc', label: m['news.sort.kindAsc']() }
  ] as const

  let kinds = $state<Record<NewsKind, string[]>>({
    resource: [],
    media: [],
    talk: []
  })
  let filtersOpen = $state(false)
  let sortingMethod = $state<'date-desc' | 'kind-asc'>('date-desc')
  const allFilters = $derived(Object.values(kinds).flat())
  const filterCount = $derived(allFilters.reduce((acc, f) => acc + (f.length ? 1 : 0), 0))
  const filteredNews = $derived.by(() => {
    return news
      .filter((n) => {
        if (allFilters.length === 0) return true

        return allFilters.some((k) => n.subKind === k)
      })
      .sort((a, b) => {
        switch (sortingMethod) {
          case 'kind-asc':
            return SUBKINDS[a.kind].title.localeCompare(SUBKINDS[b.kind].title)
          default:
            if (!a.date) return -1
            if (!b.date) return 1
            // @ts-expect-error date works
            return b.date - a.date
        }
      })
      .sort((a, b) => {
        if (a.pinned && b.pinned) return 0
        if (a.pinned) return -1
        if (b.pinned) return 1
        return 0
      })
  })

  function resetFilters(e: MouseEvent) {
    e.preventDefault()
    Object.keys(kinds).forEach((k) => (kinds[k as NewsKind].length = 0))
  }
</script>

<SeoHead title={m['seo.titles.news']()} />

<main id="content" tabindex="-1">
  <div class="px-4 py-12 lg:px-6 mx-auto w-full max-w-[1100px]">
    <h1 class="mb-7 font-serif text-3xl font-bold">{m['news.title']()}</h1>

    <div class="md:flex md:flex-row md:gap-8">
      <section class="mb-5 md:mb-0 md:basis-1/3 md:shrink-0" aria-label={m['news.filters.show']()}>
        <div class="h-full">
          <button
            id="results-count"
            aria-expanded={filtersOpen}
            aria-controls="news-filters-section"
            type="button"
            class="focusable gap-2 px-4 py-3 border-grey-300 bg-white text-sm font-medium md:hidden flex w-full items-center rounded-2xl border"
            onclick={() => (filtersOpen = !filtersOpen)}
          >
            {m['news.filters.show']()}
            {#if filterCount}
              <span class="bg-primary px-2 text-xs font-medium text-white rounded-full">
                {filterCount}
              </span>
            {/if}
            <Icon
              icon="i-lu-chevron-down"
              size="sm"
              class={['ms-auto motion-safe:transition-transform', filtersOpen && 'rotate-180']}
            />
          </button>

          <div class={['md:block', !filtersOpen && 'hidden']} id="news-filters-section">
            <form class="mt-8 md:mt-0">
              {#each filters as filter (filter.id)}
                <div class="mb-8">
                  <Badge variant={filter.variant} size="md" class="mb-2 w-full" aria-hidden="true">
                    <Icon icon={filter.icon} size="xs" class="me-1" />
                    {filter.legend}
                  </Badge>
                  <CheckboxGroup
                    id="checkbox-{filter.id}"
                    label={filter.legend}
                    hideLabel
                    options={filter.options}
                    bind:value={kinds[filter.id]}
                  />
                </div>
              {/each}

              <div class="mb-8">
                <Button
                  text={m['news.filters.clear']()}
                  icon="i-lu-trash-2"
                  variant="tertiary"
                  disabled={filterCount === 0}
                  onclick={resetFilters}
                />
              </div>
            </form>
          </div>
        </div>
      </section>

      <div class="basis-full">
        <p class="mb-4 text-lg font-semibold" role="status">
          {m['news.count']({ count: filteredNews.length })}
        </p>

        <div class="mb-6 gap-1.5 text-sm flex flex-col">
          <label class="font-semibold" for="news-order">{m['news.sort.label']()}</label>
          <select
            id="news-order"
            bind:value={sortingMethod}
            name="news-order"
            class="focusable px-3 py-2 border-grey-400 bg-white text-sm w-auto max-w-full self-start rounded-lg border"
          >
            {#each sortingOptions as option (option.value)}
              <option value={option.value}>{option.label}</option>
            {/each}
          </select>
        </div>

        <div class="gap-6 md:grid-cols-2 xl:grid-cols-3 grid">
          {#each filteredNews as news (news.title)}
            <!-- News items are only written in French -->
            <div
              lang="fr"
              class="border-grey-300 bg-white shadow-xs focusable-has relative flex flex-col overflow-hidden rounded-2xl border"
            >
              <div class="gap-3 px-5 pt-5 pb-5 md:px-4 md:pt-4 flex grow flex-col">
                <h2 class="text-lg font-semibold">
                  {#if news.href === '#'}
                    <span class="text-black">{news.title}</span>
                  {:else}
                    <Link
                      href={news.href as `https://${string}`}
                      text={news.title}
                      hideExternalIcon
                      class="text-black no-underline outline-none after:absolute after:inset-0 after:content-['']"
                    />
                  {/if}
                </h2>

                <div class="text-sm text-grey-800">
                  {news.desc}
                </div>

                <div class="order-first">
                  <ul class="gap-2 flex flex-wrap">
                    {#if news.pinned}
                      <li>
                        <Badge variant="red" size="xs">
                          <Icon icon="i-lu-pin" size="xs" />
                        </Badge>
                      </li>
                    {/if}
                    <li>
                      <Badge
                        variant={SUBKINDS[news.kind].variant}
                        size="xs"
                        text={SUBKINDS[news.kind].title}
                      />
                    </li>
                    <li>
                      <Badge
                        size="xs"
                        text={!news.date ? m['news.allYear']() : news.date.toLocaleDateString()}
                      />
                    </li>
                  </ul>
                </div>

                <div class="pt-2 pe-1 mt-auto">
                  <!-- The card title already links to the article, so this is a visual repeat -->
                  <p
                    class={[
                      'gap-1 text-sm ms-auto flex w-fit justify-end',
                      news.href !== '#' ? 'text-primary border-b-1' : 'text-grey-800'
                    ]}
                  >
                    {news.linkLabel}
                    {#if news.href.startsWith('/')}
                      <Icon icon="i-lu-arrow-right" size="xs" class="mt-1" />
                    {:else if news.href && news.href !== '#'}
                      <Icon icon="i-lu-external-link" size="xs" class="mt-1" />
                    {/if}
                  </p>
                </div>
              </div>
              <div class="order-first">
                <img
                  loading="lazy"
                  decoding="async"
                  class="aspect-video w-full object-cover"
                  src="/news/{news.imgSrc}"
                  alt=""
                />
              </div>
            </div>
          {/each}
        </div>

        {#if filteredNews.length === 0}
          <p class="mt-8 text-lg text-grey-800">
            {m['news.empty']()}
          </p>
        {/if}
      </div>
    </div>
  </div>
</main>
