<script lang="ts">
  import { getContext } from 'svelte'
  import type { AccordionProps } from './accordion'

  let {
    label,
    content,
    name,
    open = $bindable(false),
    children,
    ...props
  }: AccordionProps = $props()

  const groupName = getContext<string | undefined>('ads-accordion-group')
</script>

<details
  {...props}
  bind:open
  name={name ?? groupName}
  class={['group border-grey-300 border-b', props.class]}
>
  <summary
    class={[
      'gap-4 py-4 text-sm text-grey-950 flex cursor-pointer list-none items-center justify-between',
      'focusable rounded-sm [&::-webkit-details-marker]:hidden'
    ]}
  >
    <span>{label}</span>
    <span
      aria-hidden="true"
      class={[
        'size-8 border-grey-400 bg-white text-primary flex shrink-0 items-center justify-center rounded-full border',
        'motion-safe:transition-transform group-open:rotate-45'
      ]}
    >
      <span class="i-lu-plus size-4"></span>
    </span>
  </summary>
  <div class="pb-5 pe-12 text-sm text-grey-800 [&_a]:ads-link [&_p]:mb-2">
    {#if typeof content === 'string'}{content}{:else if content}{@render content()}{/if}
    {@render children?.()}
  </div>
</details>
