import type { Snippet } from 'svelte'
import type { ClassValue, SvelteHTMLElements } from 'svelte/elements'
import type { IconClass } from '../icon/icon'

export type TabItem = {
  id: string
  label: string
  /** A tab with an href is a separate page: only the open one is rendered */
  href?: string
  content?: string
  icon?: IconClass
}

export type TabsComponentProps<T extends TabItem> = {
  tabs: Readonly<T[]>
  label: string
  initialId?: T['id']
  panelClass?: ClassValue
  tab?: Snippet<[T]>
}

export type TabsProps<T extends TabItem> = SvelteHTMLElements['div'] & TabsComponentProps<T>
