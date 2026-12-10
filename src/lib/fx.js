// Tiny event bus so any section can fire confetti / bursts / toasts anywhere.

const listeners = new Set()
const toastListeners = new Set()
const memoryListeners = new Set()

export const fx = {
  burst(opts = {}) {
    listeners.forEach((fn) => fn(opts))
  },
  on(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  toast(message, duration = 3400) {
    toastListeners.forEach((fn) => fn({ message, duration }))
  },
  onToast(fn) {
    toastListeners.add(fn)
    return () => toastListeners.delete(fn)
  },
  notifyMemories() {
    memoryListeners.forEach((fn) => fn())
  },
  onMemories(fn) {
    memoryListeners.add(fn)
    return () => memoryListeners.delete(fn)
  },
}

// A mutable shared "intensity" value for canvas particle fields.
// Components can set it (0 = calm, 1 = normal, 2 = hyper) without re-rendering canvases.
const state = { intensity: 1 }
const stateListeners = new Set()

export const fxState = {
  get intensity() {
    return state.intensity
  },
  setIntensity(value) {
    state.intensity = value
    stateListeners.forEach((fn) => fn(value))
  },
  subscribe(fn) {
    stateListeners.add(fn)
    fn(state.intensity)
    return () => stateListeners.delete(fn)
  },
}