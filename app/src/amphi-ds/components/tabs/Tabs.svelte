<script lang="ts" generics="T extends TabItem">
  import { resolve } from '$app/paths'
  import type { ResolvedPathname } from '$app/types'
  import { untrack } from 'svelte'
  import Icon from '../icon/Icon.svelte'
  import type { TabItem, TabsProps } from './tabs'

  // resolve() is typed for routes known at compile time, one literal per call. Tabs
  // takes its hrefs as plain strings, so the generic signature can never match.
  const resolveHref = resolve as (href: string) => ResolvedPathname

  let {
    tabs,
    label,
    initialId = untrack(() => tabs[0].id),
    panelClass,
    tab,
    ...props
  }: TabsProps<T> = $props()

  let currentTabId = $state(untrack(() => initialId))

  function selectTab(index: number) {
    const item = tabs[index]
    if (!item) return
    currentTabId = item.id
    document.getElementById(`tab-${item.id}`)?.focus()
  }

  function handleKeydown(event: KeyboardEvent, index: number) {
    let next: number | undefined
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = tabs.length - 1
    if (next === undefined) return
    event.preventDefault()
    selectTab(next)
  }

  const tabClass = 'ads-link-nav whitespace-nowrap aria-selected:(bg-primary-100 text-primary)'
</script>

<div {...props}>
  <ul
    role="tablist"
    aria-label={label}
    class="gap-1 p-1 border-grey-300 bg-white flex w-fit max-w-full overflow-x-auto rounded-xl border"
  >
    {#each tabs as item, index (item.id)}
      {@const selected = item.id === currentTabId}
      {@const itemProps = {
        id: `tab-${item.id}`,
        role: 'tab',
        tabindex: selected ? 0 : -1,
        'aria-selected': selected,
        'aria-controls': `tab-${item.id}-panel`,
        class: tabClass,
        onclick: () => (currentTabId = item.id),
        onkeydown: (e: KeyboardEvent) => handleKeydown(e, index)
      }}
      <li role="presentation">
        {#if item.href}
          <a {...itemProps} href={resolveHref(item.href)}>
            {#if item.icon}<Icon icon={item.icon} size="sm" />{/if}{item.label}
          </a>
        {:else}
          <button {...itemProps} type="button">
            {#if item.icon}<Icon icon={item.icon} size="sm" />{/if}{item.label}
          </button>
        {/if}
      </li>
    {/each}
  </ul>
  {#each tabs as item (item.id)}
    <div
      id={`tab-${item.id}-panel`}
      role="tabpanel"
      aria-labelledby={`tab-${item.id}`}
      tabindex="0"
      hidden={item.id !== currentTabId}
      class={['focusable py-6', panelClass]}
    >
      {#if item.content}{item.content}{:else if !item.href || item.id === currentTabId}{@render tab?.(
          item
        )}{/if}
    </div>
  {/each}
</div>
