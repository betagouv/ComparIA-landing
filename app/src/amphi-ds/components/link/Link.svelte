<script lang="ts" generics="AsButton extends boolean = false">
  import type { ResolvedPathname } from '$app/types'
  import { m } from '../../utils/i18n'
  import { buttonClass, iconSize } from '../button/button'
  import Icon from '../icon/Icon.svelte'
  import { type LinkProps } from './link'

  let {
    text,
    href,
    hideExternalIcon = false,
    button = false as AsButton,
    size = 'md',
    variant,
    icon,
    iconOnly,
    iconPos,
    nav = false,
    children,
    ...props
  }: LinkProps<AsButton> = $props()

  // Only web links leave the site in a new tab: mailto: and tel: open an app, relative paths stay here
  const external = $derived(/^https?:/i.test(href))
  const externalProps = $derived(
    external
      ? {
          rel: 'noopener external',
          target: '_blank'
        }
      : {}
  )
  const iconSize_ = $derived(iconSize(size))
</script>

{#snippet content()}
  {#if typeof text === 'string'}
    {text}
  {:else if typeof text === 'function'}
    {@render text()}
  {/if}
  {@render children?.()}
{/snippet}

<a
  {...externalProps}
  {...props}
  href={href as ResolvedPathname}
  class={[
    button ? buttonClass({ variant, size, iconOnly }) : nav ? 'ads-link-nav' : 'ads-link',
    props.class
  ]}
>
  {#if icon && iconPos !== 'end'}<Icon {icon} size={iconSize_} />{/if}
  {#if iconOnly}
    <span class="sr-only">{@render content()}</span>
  {:else}
    {@render content()}
  {/if}
  {#if icon && iconPos === 'end'}<Icon {icon} size={iconSize_} />{/if}
  {#if external}
    {#if !hideExternalIcon}<span class="i-lu-external-link" aria-hidden="true"></span>{/if}
    <span class="sr-only">{m['a11y.newWindow']()}</span>
  {/if}
</a>
