<script lang="ts">
  import { Footer, Header } from '$components'
  import { Icon } from '$ads'
  import { page } from '$app/state'
  import { m } from '$lib/i18n/messages'
  import { deLocalizeUrl, getLocale } from '$lib/i18n/runtime'
  import { ALL_LOCALES, LANG_PREFIX } from '$lib/main'
  import 'uno.css'
  import '../css/app.css'

  let { children } = $props()

  const isFr = $derived(getLocale() === 'fr')

  // Every page declares the address of each of its languages, so search engines
  // index them on their own. The default is `/`, which sends the visitor to their
  // language. The current path keeps its page part, minus the language prefix.
  const pagePath = $derived(deLocalizeUrl(page.url).pathname)
  const origin = $derived(page.url.origin)

  type TallyWindow = Window & {
    Tally?: { openPopup: (id: string, options: Record<string, unknown>) => void }
  }

  // The feedback form loads only when someone asks for it, not on every page view
  let tallyLoading: Promise<void> | undefined
  function loadTally(): Promise<void> {
    tallyLoading ??= new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://tally.so/widgets/embed.js'
      script.onload = () => resolve()
      script.onerror = () => {
        tallyLoading = undefined
        reject(new Error('Tally failed to load'))
      }
      document.head.appendChild(script)
    })
    return tallyLoading
  }

  async function openFeedback() {
    await loadTally()
    ;(window as TallyWindow).Tally?.openPopup('1AVpXL', { hideTitle: true, autoClose: 5000 })
  }
</script>

<svelte:head>
  {#each ALL_LOCALES as locale (locale.code)}
    <link
      rel="alternate"
      hreflang={locale.code}
      href={`${origin}${LANG_PREFIX}/${locale.code}${pagePath}`}
    />
  {/each}
  <link rel="alternate" hreflang="x-default" href={`${origin}/`} />
</svelte:head>

<nav aria-label={m['a11y.skiplinks.label']()} class="sr-only focus-within:not-sr-only">
  <ul class="gap-4 p-2 bg-grey-100 flex">
    <li><a class="ads-link" href="#content">{m['a11y.skiplinks.content']()}</a></li>
    <li><a class="ads-link" href="#main-footer">{m['a11y.skiplinks.footer']()}</a></li>
  </ul>
</nav>

<Header />

{@render children()}

<div id="tooltips"></div>
<div id="teleports"></div>

{#if isFr}
  <button
    onclick={openFeedback}
    class="ads-btn ads-btn-primary ads-btn-lg bottom-6 right-6 shadow-md fixed z-50"
    aria-label="Donner votre avis"
    lang="fr"
  >
    <Icon icon="i-lu-message-square-text" size="sm" />
    Votre avis
  </button>
{/if}

<Footer />
