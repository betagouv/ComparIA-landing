<script lang="ts">
  import { setContext } from 'svelte'
  import Accordion from './Accordion.svelte'
  import type { AccordionGroupProps } from './accordion'

  let { items, multiple = false, children, ...props }: AccordionGroupProps = $props()

  const id = $props.id()
  // svelte-ignore state_referenced_locally
  setContext('ads-accordion-group', multiple ? undefined : `accordion-group-${id}`)
</script>

<div {...props} class={['border-grey-300 border-t', props.class]}>
  {#if items}
    {#each items as item, i (item.id ?? i)}
      <Accordion id={item.id} label={item.label} content={item.content} />
    {/each}
  {:else}
    {@render children?.()}
  {/if}
</div>
