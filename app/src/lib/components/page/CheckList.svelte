<script lang="ts">
  // List with tinted tick circles, as on the home page
  type Props = { items: string[]; color?: 'primary' | 'orange' | 'yellow'; class?: string }
  const { items, color = 'primary', class: klass }: Props = $props()
</script>

<ul class={['gap-4 flex flex-col', klass]}>
  {#each items as item, i (i)}
    <li class="gap-2.5 text-sm text-grey-900 flex items-start leading-tight">
      <span
        aria-hidden="true"
        class={[
          '-mt-px size-[18px] flex shrink-0 items-center justify-center rounded-full',
          {
            primary: 'bg-primary-100 text-primary',
            orange: 'bg-orange-100 text-orange-500',
            yellow: 'bg-yellow-200 text-yellow-600'
          }[color]
        ]}
      >
        <svg viewBox="0 0 24 24" class="size-2.5" fill="none" stroke="currentColor">
          <path
            d="M20 6 9 17l-5-5"
            stroke-width="3.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      {item}
    </li>
  {/each}
</ul>
