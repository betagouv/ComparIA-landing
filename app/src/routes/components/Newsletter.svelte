<script lang="ts">
  import { enhance } from '$app/forms'
  import { page } from '$app/state'
  import { Button } from '$ads'
  import { m } from '$lib/i18n/messages'
  import { externalLinkProps, sanitize } from '$lib/utils'

  type NewsletterResult = { newsletter?: 'success' | 'error' | 'invalid'; email?: string }

  const result = $derived(page.form as NewsletterResult | null)
  let sending = $state(false)

  const message = $derived(
    result?.newsletter === 'success'
      ? { tone: 'text-green-700', text: m['home.newsletter.success']() }
      : result?.newsletter === 'invalid'
        ? { tone: 'text-red-700', text: m['home.newsletter.invalid']() }
        : result?.newsletter === 'error'
          ? { tone: 'text-red-700', text: m['home.newsletter.error']() }
          : null
  )
</script>

<div class="p-6 pt-[39px] border-grey-300 bg-white shadow-xs rounded-xl border">
  <h2 class="font-serif text-3xl font-extrabold">{m['home.newsletter.title']()}</h2>
  <p class="mt-3.5 text-sm text-grey-900 leading-[17px]">{m['home.newsletter.desc']()}</p>

  {#if result?.newsletter === 'success'}
    <p role="status" class="mt-6 text-sm font-medium text-green-700">{message?.text}</p>
  {:else}
    <form
      method="POST"
      action="?/newsletter"
      class="mt-4"
      use:enhance={() => {
        sending = true
        return async ({ update }) => {
          await update({ reset: false })
          sending = false
        }
      }}
    >
      <label for="newsletter-email" class="text-sm font-semibold text-grey-900 block">
        {m['home.newsletter.email']()}
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autocomplete="email"
        required
        value={result?.email ?? ''}
        placeholder={m['home.newsletter.placeholder']()}
        aria-invalid={result?.newsletter === 'invalid' || undefined}
        aria-describedby={message ? 'newsletter-message' : undefined}
        class="mt-1 px-2.5 h-9 text-sm border-grey-300 bg-white placeholder:text-grey-700 focusable w-full rounded-lg border"
      />

      <!-- Spam trap: hidden from people and screen readers, bots fill it in -->
      <input
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
        class="-left-[9999px] absolute"
      />

      <label class="mt-8 gap-2.5 text-sm text-grey-900 flex cursor-pointer items-center">
        <input type="checkbox" name="consent" required class="size-5 accent-primary shrink-0" />
        {m['home.newsletter.consent']()}
      </label>

      {#if message}
        <p id="newsletter-message" role="alert" class={['mt-4 text-sm', message.tone]}>
          {message.text}
        </p>
      {/if}

      <Button
        type="submit"
        variant="secondary"
        size="sm"
        icon="i-lu-arrow-right"
        iconPos="end"
        text={m['home.newsletter.submit']()}
        disabled={sending}
        class="mt-8 px-2.5 gap-2 text-[13px] h-8"
      />

      <p class="mt-4 text-xs text-grey-700 [&_a]:ads-link">
        {@html sanitize(
          m['home.newsletter.privacy']({
            linkProps: externalLinkProps('https://www.brevo.com/legal/privacypolicy/')
          })
        )}
      </p>
    </form>
  {/if}
</div>
