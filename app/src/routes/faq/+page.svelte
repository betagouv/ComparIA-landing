<script lang="ts">
  import { Accordion, AccordionGroup } from '$ads'
  import { SEOHead } from '$components'
  import { pageFrame, sectionPad } from '$components/page'
  import { m } from '$lib/i18n/messages'
  import { sanitize } from '$lib/utils'

  const questions = (key: 'usage' | 'models' | 'datasets' | 'ecology' | 'i18n', count: number) =>
    Array.from({ length: count }, (_, i) => {
      const q = String(i + 1) as '1'
      return {
        title: m[`faq.${key}.questions.${q}.title`](),
        desc: m[`faq.${key}.questions.${q}.desc`]()
      }
    })

  const themes = [
    {
      id: 'usage',
      icon: 'i-lu-mouse-pointer-click',
      label: m['faq.usage.title'](),
      qs: questions('usage', 7)
    },
    { id: 'models', icon: 'i-lu-bot', label: m['faq.models.title'](), qs: questions('models', 6) },
    {
      id: 'datasets',
      icon: 'i-lu-database',
      label: m['faq.datasets.title'](),
      qs: questions('datasets', 4)
    },
    {
      id: 'ecology',
      icon: 'i-lu-leaf',
      label: m['faq.ecology.title'](),
      qs: questions('ecology', 5)
    },
    { id: 'i18n', icon: 'i-lu-languages', label: m['faq.i18n.title'](), qs: questions('i18n', 2) }
  ]
</script>

<SEOHead title={m['seo.titles.faq']()} />

<main id="content" tabindex="-1" class={pageFrame}>
  <section
    class="border-grey-300 px-6 pt-16 pb-12 lg:px-14 border-b text-center"
    style="background: radial-gradient(ellipse 700px 360px at 50% 0%, color-mix(in srgb, var(--color-grey-100) 60%, var(--color-white)), var(--color-white))"
  >
    <h1 class="font-serif text-[37px] leading-tight font-bold text-grey-950">{m['faq.title']()}</h1>
    <p class="mt-3 text-base text-grey-900 mx-auto max-w-[620px]">{m['faq.desc']()}</p>
    <nav aria-label={m['faq.title']()} class="mt-8">
      <ul class="gap-2 flex flex-wrap justify-center">
        {#each themes as theme (theme.id)}
          <li>
            <a
              href="#{theme.id}"
              class="gap-1.5 px-3.5 py-1.5 text-sm font-medium border-grey-300 bg-white shadow-xs hover:bg-grey-50 focusable inline-flex items-center rounded-full border"
            >
              <span class={[theme.icon, 'size-3.5 text-primary']} aria-hidden="true"></span>
              {theme.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </section>

  <div class={['gap-12 flex flex-col', sectionPad]}>
    {#each themes as theme (theme.id)}
      <section
        id={theme.id}
        aria-labelledby="{theme.id}-title"
        class="scroll-mt-24 mx-auto w-full max-w-[800px]"
      >
        <h2
          id="{theme.id}-title"
          class="gap-3 font-serif text-2xl font-extrabold flex items-center"
        >
          <span
            class="size-8 bg-primary-100 text-primary flex shrink-0 items-center justify-center rounded-lg"
            aria-hidden="true"
          >
            <span class={[theme.icon, 'size-4']}></span>
          </span>
          {theme.label}
        </h2>
        <AccordionGroup
          class="mt-4 [&_summary]:text-base [&_summary]:text-grey-950 [&_summary]:py-[11px] [&_summary]:ps-1 [&_summary]:pe-5 [&_summary>span:last-child]:size-[38px] [&_summary>span:last-child]:border-grey-300 [&_summary>span:last-child]:shadow-xs [&_summary_.i-lu-plus]:size-5 [&>details:last-child]:border-b-0"
        >
          {#each theme.qs as q, i (i)}
            <Accordion id="{theme.id}-{i + 1}" label={q.title}>
              {@html sanitize(q.desc)}
            </Accordion>
          {/each}
        </AccordionGroup>
      </section>
    {/each}
  </div>
</main>
