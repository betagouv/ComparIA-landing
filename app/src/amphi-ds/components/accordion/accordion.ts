import type { Snippet } from 'svelte'
import type { SvelteHTMLElements } from 'svelte/elements'

export type AccordionComponentProps = {
  label: string
  content?: string | Snippet
  /** Accordions sharing a name close each other: only one stays open */
  name?: string
  open?: boolean
}

export type AccordionProps = SvelteHTMLElements['details'] & AccordionComponentProps

export type AccordionItem = { id?: string; label: string; content: string }

export type AccordionGroupProps = SvelteHTMLElements['div'] & {
  items?: AccordionItem[] | Readonly<AccordionItem[]>
  /** Let several accordions stay open at once */
  multiple?: boolean
}
