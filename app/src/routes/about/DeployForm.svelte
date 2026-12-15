<script lang="ts">
  import { Button } from '$ads'
  import { card } from '$components/page'
  import { m } from '$lib/i18n/messages'
  import { CONTACT_URL } from '$lib/main'

  // No form service yet: sending opens the visitor's email app with the message filled in
  const fields = [
    { name: 'name', label: m['about.deploy.form.name'](), type: 'text', autocomplete: 'name' },
    {
      name: 'org',
      label: m['about.deploy.form.org'](),
      type: 'text',
      autocomplete: 'organization'
    },
    {
      name: 'country',
      label: m['about.deploy.form.country'](),
      type: 'text',
      autocomplete: 'country-name'
    },
    {
      name: 'language',
      label: m['about.deploy.form.language'](),
      type: 'text',
      autocomplete: 'off'
    },
    { name: 'email', label: m['about.deploy.form.email'](), type: 'email', autocomplete: 'email' }
  ] as const

  function onsubmit(event: SubmitEvent) {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const subject = m['about.deploy.form.subject']({ language: value('language') })
    const body = [
      ...fields.map((field) => `${field.label}: ${value(field.name)}`),
      '',
      value('message')
    ].join('\n')
    window.location.href = `mailto:${CONTACT_URL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const input =
    'mt-1 px-2.5 h-9 text-sm border-grey-300 bg-white focusable w-full rounded-lg border'
</script>

<form class={[card, 'p-6']} {onsubmit}>
  <h3 class="text-base font-bold">{m['about.deploy.form.title']()}</h3>
  <div class="mt-5 gap-x-4 gap-y-3 sm:grid-cols-2 grid">
    {#each fields as field (field.name)}
      <div class={field.name === 'email' ? 'sm:col-span-2' : ''}>
        <label for="deploy-{field.name}" class="text-sm font-semibold text-grey-900 block">
          {field.label}
        </label>
        <input
          id="deploy-{field.name}"
          name={field.name}
          type={field.type}
          autocomplete={field.autocomplete}
          required
          class={input}
        />
      </div>
    {/each}
    <div class="sm:col-span-2">
      <label for="deploy-message" class="text-sm font-semibold text-grey-900 block">
        {m['about.deploy.form.message']()}
      </label>
      <textarea id="deploy-message" name="message" rows="4" class={[input, 'py-2 h-auto']}
      ></textarea>
    </div>
  </div>
  <Button
    type="submit"
    variant="secondary"
    size="sm"
    icon="i-lu-arrow-right"
    iconPos="end"
    text={m['about.deploy.form.submit']()}
    class="mt-6 px-2.5 gap-2 text-[13px] h-8"
  />
  <p class="mt-3 text-xs text-grey-700">{m['about.deploy.form.note']()}</p>
</form>
