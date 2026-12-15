<script lang="ts">
  import { Dropdown } from '$ads'
  import { m } from '$lib/i18n/messages'
  import { getLocale } from '$lib/i18n/runtime'
  import { ALL_LOCALES, onLocaleChange } from '$lib/main'
  import type { ClassValue } from 'svelte/elements'

  let { class: className, compact = false }: { class?: ClassValue; compact?: boolean } = $props()

  const currentLocale = getLocale()
  const localeData = $derived(ALL_LOCALES.find((loc) => loc.code === currentLocale)!)
</script>

<div class={className}>
  <Dropdown
    icon="i-lu-languages"
    title={m['actions.selectLanguage']()}
    buttonClass="ads-btn-sm h-9 px-2.5 text-[13px]"
    placement="bottom-end"
    closeOnSelect
    teleport
  >
    {#snippet label()}
      <!-- The short code saves room in the header between 992 and 1248px -->
      <span class={compact ? 'xl:inline hidden' : ''}>{localeData.name}</span>
      {#if compact}<span class="xl:hidden">{localeData.short}</span>{/if}
    {/snippet}
    <ul class="p-1 flex flex-col">
      {#each ALL_LOCALES as locale (locale.code)}
        <li>
          <button
            type="button"
            class="ads-link-nav w-full"
            lang={locale.code}
            aria-current={locale.code === currentLocale || undefined}
            onclick={() => onLocaleChange(locale.code)}
          >
            {locale.long}
          </button>
        </li>
      {/each}
    </ul>
  </Dropdown>
</div>
