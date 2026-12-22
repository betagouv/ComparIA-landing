import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

// required for svelte5 + jsdom as jsdom does not support matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  enumerable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
})

// jsdom has no modal dialogs: give <dialog> the open/close behaviour the Modal tests rely on
const dialogProto = HTMLDialogElement.prototype as HTMLDialogElement & Record<string, unknown>
dialogProto.showModal ??= function (this: HTMLDialogElement) {
  this.open = true
}
dialogProto.show ??= function (this: HTMLDialogElement) {
  this.open = true
}
dialogProto.close ??= function (this: HTMLDialogElement, returnValue?: string) {
  if (!this.open) return
  if (returnValue !== undefined) this.returnValue = returnValue
  this.open = false
  this.dispatchEvent(new Event('close'))
}

// add more mocks here if you need them
