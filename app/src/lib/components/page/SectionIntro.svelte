<script lang="ts">
  // Tag, title and description that open a section, as on the home page
  type Props = {
    tag: string
    title: string
    desc?: string
    variant?: 'primary' | 'orange' | 'yellow'
    level?: 1 | 2
    class?: string
  }
  const { tag, title, desc, variant = 'primary', level = 2, class: klass }: Props = $props()
</script>

<div class={klass}>
  <span
    class={[
      'px-4 py-1.5 text-xs font-semibold inline-block rounded-full',
      {
        primary: 'bg-primary-50 text-primary',
        orange: 'bg-orange-50 text-orange-500',
        yellow: 'bg-yellow-50 text-yellow-700'
      }[variant]
    ]}
  >
    {tag}
  </span>
  <svelte:element
    this={`h${level}`}
    class="mt-3 font-serif text-3xl font-extrabold max-w-[560px] leading-tight"
  >
    {title}
  </svelte:element>
  {#if desc}
    <p class="mt-3 text-base text-grey-900 max-w-[560px] leading-snug">{desc}</p>
  {/if}
</div>
