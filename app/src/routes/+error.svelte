<script lang="ts">
  import { localHref } from '$lib/main'
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
  import { Link } from '$ads'
  import { SEOHead } from '$components'
  import { m } from '$lib/i18n/messages'
  import { sanitize } from '$lib/utils'

  const key = $derived(page.status === 404 ? '404' : 'unexpected')
</script>

<SEOHead title={m[`errors.${key}.title`]()} />

<main id="content" tabindex="-1">
  <div class="mx-auto w-full max-w-[1100px] px-4 lg:px-6">
    <div
      class="my-14 md:mt-24 md:mb-20 gap-10 md:grid-cols-[1fr_auto] grid items-center justify-center md:max-w-[800px] mx-auto"
    >
      <div>
        <h1 class="mb-4 font-serif text-4xl font-bold">{m[`errors.${key}.title`]()}</h1>
        <p class="mb-6 text-sm text-grey-800">{m[`errors.${key}.error`]({ code: page.status })}</p>
        <p class="mb-6 text-xl text-grey-950">{m[`errors.${key}.sorry`]()}</p>
        <p class="mb-10 text-sm text-grey-800 [&_a]:ads-link">
          {@html sanitize(m[`errors.${key}.desc`]())}
        </p>

        <ul class="gap-4 md:flex-row flex flex-col">
          {#if key === '404'}
            <li>
              <Link button href={localHref(resolve('/'))} text={m['actions.home']()} />
            </li>
          {/if}
          <li>
            <Link
              button
              variant="secondary"
              href="https://adtk8x51mbw.eu.typeform.com/to/duuGRyEX"
              text={m['actions.contactUs']()}
            />
          </li>
        </ul>
      </div>
      <div
        aria-hidden="true"
        class="size-40 bg-primary-50 text-primary flex items-center justify-center justify-self-center rounded-full"
      >
        <span class={[key === '404' ? 'i-lu-file-question' : 'i-lu-server-crash', 'size-16']}
        ></span>
      </div>
    </div>
  </div>
</main>
