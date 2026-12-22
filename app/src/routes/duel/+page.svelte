<script lang="ts">
  import { Accordion, AccordionGroup, Icon, Link } from '$ads'
  import { SEOHead } from '$components'
  import { m } from '$lib/i18n/messages'
  import { sanitize } from '$lib/utils'

  const KIT_URL = 'https://formulaire.beta.numerique.gouv.fr/duels-de-l-ia'

  const formatPoints = ['duration', 'place', 'access', 'turnkey'] as const
  const guidePoints = ['walkthrough', 'slides', 'faq', 'extension'] as const

  const publicCards = (
    [
      { i18nKey: 'schools', icon: 'i-lu-school', variant: 'text-yellow-600' },
      { i18nKey: 'universities', icon: 'i-lu-graduation-cap', variant: 'text-red-600' },
      { i18nKey: 'associations', icon: 'i-lu-house-heart', variant: 'text-green-600' },
      { i18nKey: 'companies', icon: 'i-lu-building-2', variant: 'text-primary' }
    ] as const
  ).map(({ i18nKey, ...card }) => ({
    ...card,
    title: m[`duel.publics.${i18nKey}.title`](),
    desc: m[`duel.publics.${i18nKey}.desc`]()
  }))

  const workshopSteps = (['intro', 'duel', 'vote', 'reveal', 'debate', 'conclusion'] as const).map(
    (i18nKey) => ({
      title: m[`duel.steps.${i18nKey}.title`](),
      duration: m[`duel.steps.${i18nKey}.duration`](),
      desc: m[`duel.steps.${i18nKey}.desc`]()
    })
  )

  const faq = (['size', 'expertise', 'duration'] as const).map((i18nKey) => ({
    title: m[`duel.faq.${i18nKey}.title`](),
    desc: m[`duel.faq.${i18nKey}.desc`]()
  }))
</script>

<SEOHead title={m['seo.titles.duel']()} />

<main id="content" tabindex="-1">
  <section class="bg-grey-50 py-15">
    <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
      <div class="gap-10 md:grid-cols-2 lg:px-20 grid">
        <div class="md:max-w-[415px] my-auto">
          <h1 class="mb-3 font-serif text-3xl font-bold">
            {@html sanitize(m['duel.hero.title']({ props: 'class="text-primary"' }))}
          </h1>
          <p class="mb-7 text-base md:text-lg text-grey-800">
            {@html sanitize(m['duel.hero.desc']())}
          </p>

          <Link button href={KIT_URL} text={m['duel.hero.cta']()} size="lg" class="w-full" />
        </div>

        <div class="my-auto">
          <img
            src="/duel/workshop.webp"
            class="h-auto shadow-md block w-full rounded-xl"
            alt={m['duel.hero.alt']()}
          />
        </div>
      </div>
    </div>
  </section>

  <section class="bg-grey-100 py-15">
    <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
      <div class="gap-10 md:grid-cols-2 lg:px-20 grid">
        <h2 class="font-serif text-xl font-bold md:max-w-[460px] my-auto leading-[1.875]">
          {@html sanitize(m['duel.format.title']({ props: 'class="text-primary"' }))}
        </h2>

        <ul class="md:ms-auto my-auto">
          {#each formatPoints as point (point)}
            <li class="gap-2 not-last:mb-4 text-base md:text-lg text-grey-800 flex items-center">
              <Icon icon="i-lu-circle-check" class="text-primary shrink-0" />
              {m[`duel.format.${point}`]()}
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  <section class="bg-grey-50 py-15">
    <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
      <div class="lg:px-10">
        <div class="mb-6 text-center">
          <h2 class="mb-3 font-serif text-2xl font-bold">{m['duel.publics.title']()}</h2>
          <p class="text-grey-800">{m['duel.publics.desc']()}</p>
        </div>

        <div class="gap-6 md:grid-cols-2 lg:grid-cols-4 grid">
          {#each publicCards as card, i (i)}
            <div class="border-grey-300 bg-white shadow-xs p-4 md:px-7 md:py-6 rounded-2xl border">
              <Icon icon={card.icon} class={['block', card.variant]} size="lg" />
              <h3 class="my-3 md:mt-5 text-lg font-semibold">{card.title}</h3>
              <p class="text-sm text-grey-800">{card.desc}</p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <section class="bg-grey-100 py-13">
    <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
      <div class="lg:px-10">
        <div class="mb-11 text-center">
          <h2 class="mb-3 font-serif text-2xl font-bold text-primary">{m['duel.steps.title']()}</h2>
          <p class="text-grey-800">{m['duel.steps.desc']()}</p>
        </div>

        <div class="gap-x-15 gap-y-10 md:grid-cols-2 md:gap-y-20 lg:grid-cols-3 grid">
          {#each workshopSteps as step, i (i)}
            <div class="gap-2 flex items-start">
              <div class="mt-1 gap-1 flex items-end">
                <div class="bg-primary h-[11px] w-[11px] rounded-full"></div>
                <span class="text-primary font-bold text-[40px] leading-none">{i + 1}</span>
              </div>
              <div>
                <h3 class="mb-1 text-base font-semibold">{step.title}</h3>
                <p><em>{step.duration}</em></p>
                <p class="text-grey-800 leading-[1.7]">{step.desc}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <section class="bg-grey-50 py-18">
    <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
      <div class="gap-10 md:grid-cols-2 lg:px-12 grid">
        <div class="md:max-w-[440px] my-auto">
          <h2 class="mb-6 font-serif text-3xl font-bold">{m['duel.guide.title']()}</h2>

          <ul class="mb-13">
            {#each guidePoints as point (point)}
              <li class="gap-2 not-last:mb-3 text-base md:text-lg text-grey-800 flex items-center">
                <Icon icon="i-lu-circle-check" class="text-primary shrink-0" />
                {m[`duel.guide.${point}`]()}
              </li>
            {/each}
          </ul>

          <Link button href={KIT_URL} text={m['duel.hero.cta']()} size="lg" />
        </div>

        <div class="my-auto">
          <img
            loading="lazy"
            decoding="async"
            src="/duel/extension.webp"
            class="h-auto shadow-md block w-full rounded-xl"
            alt={m['duel.guide.alt']()}
          />
        </div>
      </div>
    </div>
  </section>

  <section class="py-15 bg-white">
    <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
      <div class="lg:px-24">
        <h2 class="mb-8 lg:mb-10 font-serif text-2xl font-bold text-center">
          {m['duel.faq.title']()}
        </h2>

        <AccordionGroup>
          {#each faq as q, i (i)}
            <Accordion id={`faq-${i}`} label={q.title}>
              {q.desc}
            </Accordion>
          {/each}
        </AccordionGroup>

        <div class="mt-8 lg:mt-11 text-center">
          <Link
            button
            size="lg"
            href={'mailto:simonas.zilinskas@beta.gouv.fr' as `https://${string}`}
            text={m['duel.faq.contact']()}
          />
        </div>
      </div>
    </div>
  </section>
</main>
