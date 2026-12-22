<script lang="ts">
  import { m } from '$lib/i18n/messages'
  import { ARENA_URL, localHref } from '$lib/main'
  import { externalLinkProps, propsToAttrs, sanitize } from '$lib/utils'

  // Full history of the arena, newest first. `vote` marks the vote milestones.
  type Item = { index: string; title?: string; desc?: string; noDate?: boolean; vote?: boolean }

  const steps = (
    [
      {
        key: 'scale',
        items: [
          { index: '4' },
          { index: '3' },
          {
            index: '2',
            title: m['product.history.steps.scale.items.2.title']({
              linkProps: externalLinkProps('https://arxiv.org/abs/2602.06669')
            })
          },
          {
            index: '1',
            title: m['product.history.steps.scale.items.1.title']({
              linkProps: externalLinkProps('https://pix.fr')
            })
          }
        ]
      },
      {
        key: 'i18n',
        items: [
          { index: '6', vote: true },
          {
            index: '5',
            noDate: true,
            title: m['product.history.steps.i18n.items.5.title']({
              linkProps: externalLinkProps('https://www.digitalpublicgoods.net/r/comparia')
            })
          },
          {
            index: '4',
            noDate: true,
            title: m['product.history.steps.i18n.items.4.title']({
              linkProps: externalLinkProps('https://ai-arenaen.dk/')
            })
          },
          {
            index: '3',
            noDate: true,
            title: m['product.history.steps.i18n.items.3.title']({
              linkProps: propsToAttrs({ href: `${ARENA_URL}/ranking` })
            }),
            desc: m['product.history.steps.i18n.items.3.desc']({
              linkProps: externalLinkProps('https://www.peren.gouv.fr/')
            })
          },
          {
            index: '2',
            title: m['product.history.steps.i18n.items.2.title']({
              linkProps: propsToAttrs({ href: localHref('/duel') })
            })
          },
          { index: '1' }
        ]
      },
      {
        key: 'acceleration',
        items: [
          {
            index: '3',
            desc: m['product.history.steps.acceleration.items.3.desc']({
              hgLinkProps: externalLinkProps('https://huggingface.co/comparIA'),
              dataLinkProps: externalLinkProps('https://www.data.gouv.fr/datasets/compar-ia/')
            })
          },
          {
            index: '2',
            vote: true,
            desc: m['product.history.steps.acceleration.items.2.desc']({
              linkProps: externalLinkProps('https://bunka.ai/fr/articles/french-ai-usage-study')
            })
          },
          { index: '1', vote: true }
        ]
      },
      {
        key: 'construction',
        items: [
          {
            index: '4',
            title: m['product.history.steps.construction.items.4.title']({
              linkProps: propsToAttrs({ href: localHref('/news/bnf') })
            })
          },
          { index: '3' },
          { index: '2' },
          { index: '1' }
        ]
      },
      { key: 'investigation', items: [{ index: '1' }] }
    ] as const satisfies { key: string; items: Item[] }[]
  ).map((step) => ({
    key: step.key,
    tag: m[`product.history.steps.${step.key}.tag`](),
    items: (step.items as readonly Item[]).map((item) => {
      // Keys are built from the step and index, which the list above keeps in sync with the messages
      const msg = m as unknown as Record<string, () => string>
      const base = `product.history.steps.${step.key}.items.${item.index}`
      return {
        date: item.noDate ? null : msg[`${base}.date`](),
        vote: !!item.vote,
        title: item.title ?? msg[`${base}.title`](),
        desc: item.desc ?? msg[`${base}.desc`]()
      }
    })
  }))
</script>

<div class="flex flex-col">
  {#each steps as step (step.key)}
    <div class="pb-6">
      <div class="md:ps-[172px] ps-9">
        <span
          class="px-3 py-1 text-xs font-semibold bg-primary-50 text-primary inline-block rounded-full"
        >
          {step.tag}
        </span>
      </div>

      <ol class="mt-4">
        {#each step.items as item, i (i)}
          <li class="gap-x-4 grid grid-cols-[20px_1fr] md:grid-cols-[140px_20px_1fr]">
            <p class="pt-px text-sm font-semibold text-grey-900 md:block hidden text-end">
              {item.date ?? ''}
            </p>
            <div class="relative flex justify-center">
              <span
                aria-hidden="true"
                class={[
                  'mt-0.5 size-4 relative z-1 rounded-full border-3',
                  item.vote ? 'border-yellow-500 bg-yellow-100' : 'border-primary bg-white'
                ]}
              ></span>
              <span
                aria-hidden="true"
                class="top-5 border-grey-300 absolute bottom-0 border-s-2 border-dashed"
              ></span>
            </div>
            <div class="pb-7 max-w-[620px]">
              {#if item.date}
                <p class="mb-1 text-sm font-semibold text-grey-900 md:hidden">{item.date}</p>
              {/if}
              <p class="text-base font-semibold text-grey-950 [&_a]:ads-link">
                {@html sanitize(item.title)}
              </p>
              <p class="mt-1 text-sm text-grey-800 leading-snug [&_a]:ads-link">
                {@html sanitize(item.desc)}
              </p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
  {/each}
</div>
