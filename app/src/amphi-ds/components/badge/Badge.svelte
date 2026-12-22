<script lang="ts">
  import Tooltip from '../tooltip/Tooltip.svelte'
  import { badgeClass, type BadgeProps } from './badge'

  let { text, variant, size, tooltip, children, ...props }: BadgeProps = $props()
</script>

<span {...props} class={[badgeClass({ variant, size }), props.class]}>
  {#if text}{text}{/if}
  {@render children?.()}
  {#if tooltip}<Tooltip content={tooltip} />{/if}
</span>
