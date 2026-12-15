// @unocss-include
import type { SvelteHTMLElements } from 'svelte/elements'
import type { PaletteColor } from '../../preset/colors'

export const BADGE_SIZES = ['xs', 'sm', 'md'] as const
export type BadgeSize = (typeof BADGE_SIZES)[number]
export type BadgeVariant = PaletteColor

export type BadgeComponentProps = {
  text?: string
  variant?: BadgeVariant
  size?: BadgeSize
  /** Help text shown in a tooltip next to the label */
  tooltip?: string
}

export type BadgeProps = SvelteHTMLElements['span'] & BadgeComponentProps

// Full class strings so UnoCSS finds them when scanning this file
const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-primary-50 text-primary-700',
  grey: 'bg-grey-100 text-grey-900',
  red: 'bg-red-100 text-red-800',
  orange: 'bg-orange-100 text-orange-800',
  yellow: 'bg-yellow-100 text-yellow-900',
  green: 'bg-green-100 text-green-800',
  teal: 'bg-teal-100 text-teal-800',
  sky: 'bg-sky-100 text-sky-800',
  purple: 'bg-purple-100 text-purple-800'
}

export function badgeClass(options: Pick<BadgeComponentProps, 'variant' | 'size'> = {}) {
  const { variant = 'grey', size = 'md' } = options
  return [
    'inline-flex w-fit items-center gap-1 rounded-full font-medium whitespace-nowrap',
    { xs: 'px-1.5 py-0.5 text-2xs', sm: 'px-2 py-0.5 text-xs', md: 'px-2.5 py-1 text-xs' }[size],
    VARIANT_CLASSES[variant]
  ]
}
