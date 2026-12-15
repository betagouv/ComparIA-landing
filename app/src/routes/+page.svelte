<script lang="ts">
  import { resolve } from '$app/paths'
  import { Accordion, AccordionGroup, Icon, Link } from '$ads'
  import type { IconClass } from '$ads/components/icon/icon'
  import { SEOHead } from '$components'
  import { env } from '$env/dynamic/public'
  import { m } from '$lib/i18n/messages'
  import { localHref } from '$lib/main'
  import { instanceUrl } from '$lib/instance'
  import { sanitize } from '$lib/utils'
  import { Newsletter } from './components'

  if (env.PUBLIC_GIT_COMMIT) console.log(`Git commit: ${env.PUBLIC_GIT_COMMIT}`)

  let prompt = $state('')
  const canSend = $derived(prompt.trim().length > 0)

  function startChat(event: SubmitEvent) {
    event.preventDefault()
    // Send the visitor and their prompt to the arena of their country
    window.location.href = instanceUrl(
      prompt.trim(),
      undefined,
      new URLSearchParams(window.location.search)
    )
  }

  function onPromptKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      ;(event.currentTarget as HTMLTextAreaElement).form?.requestSubmit()
    }
  }

  // Lobehub logos, served by the `ai` icon collection of the Amphi DS preset
  const providers = [
    { icon: 'i-ai-anthropic', name: 'Anthropic' },
    { icon: 'i-ai-cohere-color', name: 'Cohere' },
    { icon: 'i-ai-deepseek-color', name: 'DeepSeek' },
    { icon: 'i-ai-google-color', name: 'Google' },
    { img: '/models/gemma.webp', name: 'Gemma' },
    { icon: 'i-ai-openai', name: 'OpenAI' },
    { img: '/models/ibm.webp', name: 'IBM', wide: true },
    { img: '/models/liquid.webp', name: 'Liquid AI' },
    { img: '/models/xiaomi.webp', name: 'Xiaomi' },
    { icon: 'i-ai-minimax-color', name: 'MiniMax' },
    { icon: 'i-ai-mistral-color', name: 'Mistral AI' },
    { icon: 'i-ai-meta-color', name: 'Meta' },
    { icon: 'i-ai-nvidia-color', name: 'NVIDIA' },
    { icon: 'i-ai-qwen-color', name: 'Qwen' }
  ] as const

  // Hero background: 10 rows of mono logos tinted with the primary colour.
  // Most are faint, about one in ten stands out. `?mask` makes them take `currentColor`.
  const patternIcons = [
    'i-ai-anthropic?mask',
    'i-ai-cohere?mask',
    'i-ai-deepseek?mask',
    'i-ai-google?mask',
    'i-ai-gemma?mask',
    'i-ai-openai?mask',
    'i-ai-ibm?mask',
    'i-ai-liquid?mask',
    'i-ai-minimax?mask',
    'i-ai-mistral?mask',
    'i-ai-meta?mask',
    'i-ai-nvidia?mask',
    'i-ai-qwen?mask'
  ]
  const pattern = Array.from({ length: 10 * 52 }, (_, i) => {
    let hash = Math.imul(i + 1, 0x9e3779b1)
    hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b)
    hash = (hash ^ (hash >>> 13)) >>> 0
    return {
      icon: patternIcons[hash % patternIcons.length],
      strong: hash % 100 < 9
    }
  })

  const useItems = (['compare', 'test', 'measure'] as const).map((key) =>
    m[`home.use.${key}.title`]()
  )

  const voteItems = (['prefs', 'datasets'] as const).map((key) =>
    m[`home.vote.steps.${key}.desc`]()
  )

  const voteCards = (
    [
      { key: 'datasets', icon: 'i-lu-database' },
      { key: 'evals', icon: 'i-lu-clipboard-check' },
      { key: 'leaderboard', icon: 'i-lu-trophy' }
    ] as const
  ).map(({ key, icon }) => ({
    icon: icon as IconClass,
    title: m[`home.vote.cards.${key}.title`](),
    desc: m[`home.vote.cards.${key}.desc`]()
  }))

  const audiences = (['researchers', 'providers', 'educators'] as const).map((key) =>
    m[`home.usage.audiences.${key}`]()
  )

  const useCaseLinks = (['datasets', 'specs', 'education'] as const).map((key) =>
    m[`home.usage.card.links.${key}`]()
  )

  const useCaseCards = (
    [
      { key: 'use', icon: 'i-lu-database' },
      { key: 'educate', icon: 'i-lu-graduation-cap' },
      { key: 'explore', icon: 'i-lu-file-search' }
    ] as const
  ).map(({ key, icon }) => ({ icon: icon as IconClass, desc: m[`home.usage.card.${key}`]() }))

  const reducedFAQ = (
    [
      { id: 'usage', index: '1' },
      { id: 'models', index: '1' },
      { id: 'datasets', index: '2' },
      { id: 'ecology', index: '1' },
      { id: 'i18n', index: '1' }
    ] as const
  ).map(({ id, index }) => ({
    id,
    title: m[`faq.${id}.questions.${index}.title`](),
    desc: m[`faq.${id}.questions.${index}.desc`]()
  }))

  // The illustrations are decorative: their models and numbers come from the mockup, not real data.
  const duel = [
    {
      label: m['home.illus.modelA'](),
      dot: 'bg-yellow-400',
      vote: 'up',
      icon: 'i-ai-qwen-color',
      org: 'Qwen',
      model: 'Qwen 3.8 27B',
      license: m['home.illus.openWeight'](),
      licenseClass: 'bg-yellow-200 text-yellow-900',
      size: `${m['home.illus.size']()} S`,
      energy: '1200',
      tokens: '840',
      score: 'B',
      arrow: 'bg-green-500'
    },
    {
      label: m['home.illus.modelB'](),
      dot: 'bg-orange-500',
      vote: 'down',
      icon: 'i-ai-openai',
      org: 'Open AI',
      model: 'GPT 6.1 Sol',
      license: m['home.illus.proprietary'](),
      licenseClass: 'bg-red-100 text-red-800',
      size: `${m['home.illus.size']()} XL (${m['home.illus.est']()})`,
      energy: '5800',
      tokens: '1310',
      score: 'E',
      arrow: 'bg-yellow-600'
    }
  ]

  const card = 'border-grey-300 bg-white shadow-xs rounded-xl border'
</script>

<SEOHead />

{#snippet checkList(items: string[], color: 'primary' | 'orange' | 'yellow')}
  <ul class="gap-4 mt-7 flex flex-col">
    {#each items as item, i (i)}
      <li class="gap-2.5 text-sm text-grey-900 flex items-start leading-tight">
        <span
          aria-hidden="true"
          class={[
            '-mt-px size-[18px] flex shrink-0 items-center justify-center rounded-full',
            {
              primary: 'bg-primary-100 text-primary',
              orange: 'bg-orange-100 text-orange-500',
              yellow: 'bg-yellow-200 text-yellow-600'
            }[color]
          ]}
        >
          <svg viewBox="0 0 24 24" class="size-2.5" fill="none" stroke="currentColor">
            <path
              d="M20 6 9 17l-5-5"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
        {item}
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet sectionIntro(
  tag: string,
  variant: 'primary' | 'orange' | 'yellow',
  title: string,
  desc: string
)}
  <span
    class={[
      'px-4 py-1.5 text-xs font-semibold inline-block rounded-full',
      {
        primary: 'bg-primary-50 text-primary',
        orange: 'bg-orange-50 text-orange-800',
        yellow: 'bg-yellow-50 text-yellow-800'
      }[variant]
    ]}
  >
    {tag}
  </span>
  <h2 class="mt-3 font-serif text-3xl font-extrabold max-w-[460px] leading-tight">{title}</h2>
  <p class="mt-3 text-base text-grey-900 max-w-[490px] leading-snug">{desc}</p>
{/snippet}

<main id="content" tabindex="-1" class="border-grey-300 mx-auto w-full max-w-[1240px] lg:border-x">
  <!-- HERO -->
  <section
    class="px-4 pt-[78px] pb-[136px] relative overflow-hidden text-center"
    style="background: radial-gradient(ellipse 700px 460px at 50% 15%, color-mix(in srgb, var(--color-grey-100) 60%, var(--color-white)), var(--color-white))"
  >
    <div
      aria-hidden="true"
      class="inset-x-7 top-[205px] h-[241px] gap-[9px] pointer-events-none absolute grid grid-cols-[repeat(auto-fill,16px)] justify-between overflow-hidden text-primary"
    >
      {#each pattern as cell, i (i)}
        <span class={[cell.icon, 'size-4', cell.strong ? 'opacity-35' : 'opacity-[0.06]']}></span>
      {/each}
    </div>

    <div class="relative">
      <p class="gap-2 font-serif text-xl flex items-center justify-center">
        <img src="/orgs/comparia.svg" alt="" width="22" height="22" class="size-[22px]" />
        {m['header.title']()}
      </p>
      <h1 class="mt-3 font-serif text-[37px] leading-tight font-bold text-grey-950">
        {@html sanitize(m['home.hero.title']({ props: 'class="text-primary italic"' }))}
      </h1>
      <p class="mt-2 text-sm text-grey-900">{m['home.hero.desc']()}</p>

      <form
        onsubmit={startChat}
        class="mt-7 p-3.5 border-grey-300 bg-[#fffdfc] shadow-xs focusable-has mx-auto flex h-[125px] max-w-[664px] flex-col rounded-2xl border text-start dark:bg-white"
      >
        <label for="hero-prompt" class="sr-only">{m['home.hero.label']()}</label>
        <textarea
          id="hero-prompt"
          bind:value={prompt}
          onkeydown={onPromptKeydown}
          placeholder={m['home.hero.placeholder']()}
          class="text-sm placeholder:text-grey-700 grow resize-none bg-transparent outline-none"
        ></textarea>
        <button
          type="submit"
          disabled={!canSend}
          class="size-9 bg-primary text-white focusable disabled:bg-grey-400 flex cursor-pointer items-center justify-center self-end rounded-full disabled:cursor-not-allowed"
        >
          <span class="i-lu-arrow-up size-5" aria-hidden="true"></span>
          <span class="sr-only">{m['home.hero.submit']()}</span>
        </button>
      </form>
    </div>
  </section>

  <!-- MODELS STRIP -->
  <section
    class="border-grey-300 md:flex-row flex flex-col border-y"
    aria-labelledby="models-title"
  >
    <p
      id="models-title"
      class="px-8 py-6 text-[15px] text-grey-700 md:w-[240px] md:border-e border-grey-300 [&_strong]:text-grey-950 [&_strong]:font-medium leading-tight shrink-0 md:py-[30px]"
    >
      {@html sanitize(m['home.models.title']())}
    </p>
    <!-- Even rows: three on phones, two on tablets, one from lg, so no logo is left alone on a row -->
    <ul
      class="gap-x-2 gap-y-6 px-6 py-6 grid grow grid-cols-[repeat(var(--thirds),auto)] items-center justify-around sm:grid-cols-[repeat(var(--halves),auto)] lg:grid-cols-[repeat(var(--all),auto)]"
      style:--thirds={Math.ceil(providers.length / 3)}
      style:--halves={Math.ceil(providers.length / 2)}
      style:--all={providers.length}
    >
      {#each providers as provider (provider.name)}
        <li>
          {#if 'img' in provider}
            <img
              src={provider.img}
              alt={provider.name}
              width="32"
              height="32"
              class={['h-8 block object-contain', 'wide' in provider ? 'w-[34px]' : 'w-8']}
            />
          {:else}
            <span class={[provider.icon, 'size-8 block']} role="img" aria-label={provider.name}
            ></span>
          {/if}
        </li>
      {/each}
    </ul>
  </section>

  <!-- WHAT IS IT FOR -->
  <section
    class="border-grey-300 lg:grid-cols-2 lg:min-h-[440px] grid grid-cols-[minmax(0,1fr)] border-b"
  >
    <div class="px-6 py-16 lg:px-14 lg:pt-[70px] lg:pb-14">
      {@render sectionIntro(
        m['home.tags.usage'](),
        'primary',
        m['home.use.title'](),
        m['home.use.desc']()
      )}
      {@render checkList(useItems, 'primary')}
    </div>
    <div
      aria-hidden="true"
      class="px-6 lg:px-4 xl:px-6 py-[46px] lg:border-s border-grey-300 flex items-center justify-center"
      style="background: radial-gradient(55% 45% at 22% 18%, var(--color-white), transparent), radial-gradient(45% 40% at 92% 96%, rgb(from var(--color-white) r g b / 0.7), transparent), var(--color-primary-100)"
    >
      <!-- The cards keep their mockup sizes: on phones and small laptops the whole illustration is scaled down -->
      <div
        class="gap-x-[10px] grid w-full max-w-[505px] grid-cols-[1fr_auto_1fr] max-[559px]:(min-w-[505px] [zoom:0.64]) max-[359px]:![zoom:0.56] lg:max-xl:[zoom:0.92]"
      >
        {#each duel as model, i (i)}
          <div class={[card, 'p-3.5 pb-10 relative', i === 0 ? 'col-1' : 'col-3']}>
            <p class="gap-1.5 text-xs font-semibold flex items-center">
              <span class={['size-4 rounded-full', model.dot]}></span>{model.label}
            </p>
            <div class="mt-[10px] bg-grey-100 h-[15px] rounded-full"></div>
            <div
              class={['bg-grey-100 mt-[9px] h-[15px] rounded-full', i === 0 ? 'w-[72%]' : 'w-full']}
            ></div>
            {#if i === 1}
              <div class="bg-grey-100 mt-[9px] h-[15px] w-[60%] rounded-full"></div>
            {/if}
            <div class="bottom-2.5 right-3 gap-1 absolute flex">
              {#each ['up', 'down'] as dir (dir)}
                <span
                  class={[
                    'size-[29px] flex items-center justify-center rounded-full border',
                    model.vote === dir
                      ? 'border-primary-200 bg-primary-50 text-primary'
                      : 'border-grey-300 text-grey-800'
                  ]}
                >
                  <span class={[dir === 'up' ? 'i-lu-thumbs-up' : 'i-lu-thumbs-down', 'size-3.5']}
                  ></span>
                </span>
              {/each}
            </div>
          </div>
          {#if i === 0}
            <span class="text-[11px] text-grey-700 col-2 row-1 self-center">VS</span>
          {/if}
        {/each}
        {#each duel as _model, i (i)}
          <span
            class={[
              'i-lu-arrow-down size-4 text-grey-700 my-2 justify-self-center',
              i === 0 ? 'col-1' : 'col-3'
            ]}
          ></span>
        {/each}
        {#each duel as model, i (i)}
          <div class={[card, 'p-3.5 pb-4', i === 0 ? 'col-1' : 'col-3']}>
            <p class="gap-1 text-xs flex items-center whitespace-nowrap">
              <span class={[model.icon, 'size-4 shrink-0']}></span>
              <span>{model.org} /<strong class="font-bold">{model.model}</strong></span>
            </p>
            <p class="mt-1.5 gap-1.5 flex">
              {#each [[model.license, model.licenseClass], [model.size, 'bg-primary-100 text-primary']] as [text, tone] (text)}
                <span
                  class={[
                    'px-1.5 h-4 text-[9px] leading-4 rounded font-semibold whitespace-nowrap uppercase',
                    tone
                  ]}
                >
                  {text}
                </span>
              {/each}
            </p>
            <div class="mt-3 grid grid-cols-[116px_1fr]">
              {#each [[model.energy, 'mWh'], [model.tokens, 'tokens']] as [value, unit] (unit)}
                <p class="leading-tight whitespace-nowrap">
                  <span class="text-xl font-bold text-black">{value}</span>
                  <span class="text-xs text-grey-700">{unit}</span>
                </p>
              {/each}
            </div>
            <div
              class={[
                'mt-3 ps-2 text-[10px] font-medium flex h-[17px] w-[108px] items-center text-white [clip-path:polygon(0_0,calc(100%-9px)_0,100%_50%,calc(100%-9px)_100%,0_100%)]',
                model.arrow
              ]}
            >
              {model.score}
            </div>
            <p class="mt-0.5 text-[10px] text-grey-700 leading-tight">{m['home.illus.score']()}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- WHY VOTE -->
  <section class="border-grey-300 lg:grid-cols-2 lg:min-h-[440px] grid border-b">
    <div class="px-6 py-16 lg:px-14 lg:pt-[70px] lg:pb-14">
      {@render sectionIntro(
        m['home.tags.evaluation'](),
        'orange',
        m['home.vote.title'](),
        m['home.vote.intro']()
      )}
      {@render checkList(voteItems, 'orange')}
    </div>
    <div
      class="px-6 py-12 lg:border-s border-grey-300 flex flex-col items-center justify-center"
      style="background: radial-gradient(60% 55% at 0% 0%, color-mix(in srgb, var(--color-orange-100) 65%, var(--color-white)), transparent), radial-gradient(60% 55% at 100% 100%, color-mix(in srgb, var(--color-orange-100) 65%, var(--color-white)), transparent), var(--color-white)"
    >
      <p class="text-[15px] font-semibold text-grey-700 uppercase">{m['home.vote.flow']()}</p>
      <!-- One arrow per card, on the same columns as the cards; a single arrow once they stack -->
      <div
        aria-hidden="true"
        class="mt-[15px] gap-3 text-grey-700 grid w-full max-w-[542px] grid-cols-1 justify-items-center sm:grid-cols-3"
      >
        {#each voteCards as c, i (c.title)}
          <span class={['i-lu-arrow-down size-4', i > 0 && 'max-sm:hidden']}></span>
        {/each}
      </div>
      <ul class="mt-2.5 gap-3 grid w-full max-w-[542px] grid-cols-1 sm:grid-cols-3">
        {#each voteCards as c (c.title)}
          <li class={[card, 'p-3 sm:min-h-[157px]']}>
            <span
              class="size-8 bg-primary-50 text-primary flex items-center justify-center rounded-md"
            >
              <Icon icon={c.icon} size="sm" />
            </span>
            <p class="mt-1.5 text-sm font-semibold">{c.title}</p>
            <p class="mt-2 text-xs text-grey-800 leading-tight">{c.desc}</p>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <!-- USE CASES -->
  <section class="border-grey-300 lg:grid-cols-2 lg:min-h-[440px] grid border-b">
    <div class="px-6 py-16 lg:px-14 lg:pt-[70px] lg:pb-14">
      {@render sectionIntro(
        m['home.tags.useCases'](),
        'yellow',
        m['home.usage.title'](),
        m['home.vote.desc']()
      )}
      {@render checkList(audiences, 'yellow')}
    </div>
    <div
      class="px-6 py-12 lg:border-s border-grey-300 flex items-center justify-center"
      style="background: radial-gradient(60% 55% at 0% 0%, var(--color-yellow-200), transparent), radial-gradient(60% 55% at 100% 100%, var(--color-yellow-200), transparent), color-mix(in srgb, var(--color-yellow-100) 70%, var(--color-white))"
    >
      <div class="gap-[22px] flex w-full max-w-[458px] flex-col">
        <div aria-hidden="true" class={[card, 'py-2.5 text-center']}>
          <p class="gap-1.5 font-serif text-lg font-bold flex items-center justify-center">
            <img src="/orgs/comparia.svg" alt="" width="24" height="24" class="size-6" />
            {m['header.title']()}
          </p>
          <p
            class="gap-x-2 gap-y-1 px-3 text-xs text-grey-700 flex flex-wrap items-center justify-center"
          >
            {#each useCaseLinks as link, i (link)}
              {#if i > 0}<span class="size-1 bg-grey-400 rounded-full"></span>{/if}
              {link}
            {/each}
          </p>
        </div>
        <ul class="gap-4 flex flex-col">
          {#each useCaseCards as c (c.desc)}
            <li
              class={[
                card,
                'gap-2 ps-4 pe-3 py-3.5 text-sm text-grey-900 flex items-center leading-tight'
              ]}
            >
              <span
                class="size-8 bg-yellow-200 text-yellow-600 flex shrink-0 items-center justify-center rounded-md"
              >
                <Icon icon={c.icon} size="sm" />
              </span>
              {c.desc}
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  <!-- WHO ARE WE + NEWSLETTER -->
  <section
    class="border-grey-300 px-6 py-12 lg:px-14 border-b"
    style="background: radial-gradient(55% 60% at 0% 0%, var(--color-primary-50), transparent), radial-gradient(55% 60% at 100% 100%, var(--color-primary-50), transparent), color-mix(in srgb, var(--color-sky-50) 50%, var(--color-white))"
  >
    <div class="gap-6 lg:gap-[72px] lg:grid-cols-2 grid">
      <div class={[card, 'p-6 pt-[39px] pb-[42px]']}>
        <h2 class="font-serif text-3xl font-extrabold">{m['home.who.title']()}</h2>
        <p class="mt-3.5 text-sm text-grey-900 max-w-[466px] leading-[17px]">
          {m['home.who.origin']()}
        </p>
        <p class="mt-6 text-sm text-grey-900 max-w-[466px] leading-[17px] [&_strong]:font-semibold">
          {@html sanitize(m['home.who.operator']())}
        </p>
        <img
          loading="lazy"
          decoding="async"
          src="/orgs/alt-edic-full.webp"
          alt="ALT-EDIC"
          title="Alliance for Language Technologies (ALT-EDIC)"
          width="155"
          height="38"
          class="mt-5 h-auto w-[155px] dark:bg-[#fff]"
        />
      </div>

      <Newsletter />
    </div>
  </section>

  <!-- FAQ -->
  <section class="px-6 py-14 lg:pt-14 lg:pb-[53px] text-center">
    <span
      class="px-4 py-1.5 text-xs font-semibold bg-primary-50 text-primary inline-block rounded-full"
    >
      {m['home.tags.faq']()}
    </span>
    <h2 class="mt-3 font-serif text-3xl font-extrabold">{m['home.faq.title']()}</h2>

    <AccordionGroup
      class="mt-8 mx-auto max-w-[745px] text-start [&_summary]:text-base [&_summary]:text-grey-950 [&_summary]:py-[11px] [&_summary]:ps-1 [&_summary]:pe-5 [&_summary>span:last-child]:size-[38px] [&_summary>span:last-child]:border-grey-300 [&_summary>span:last-child]:shadow-xs [&_summary_.i-lu-plus]:size-5 [&>details:last-child]:border-b-0"
    >
      {#each reducedFAQ as q (q.id)}
        <Accordion id="faq-{q.id}" label={q.title}>
          {@html sanitize(q.desc)}
        </Accordion>
      {/each}
    </AccordionGroup>

    <Link
      button
      variant="secondary"
      size="sm"
      href={localHref(resolve('/faq'))}
      icon="i-lu-arrow-right"
      iconPos="end"
      text={m['home.faq.discover']()}
      class="mt-8 px-2.5 gap-2 text-[13px] h-8"
    />
  </section>
</main>
