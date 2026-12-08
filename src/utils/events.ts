/** Lets any CTA pre-select a service in the contact form before scrolling there. */
export const PRESELECT_EVENT = 'sl:preselect-service'

export function preselectService(service: string) {
  window.dispatchEvent(new CustomEvent<string>(PRESELECT_EVENT, { detail: service }))
}
