/**
 * Lightweight Pub/Sub Observer
 */
export class EventBus {
  #listeners = new Map();

  subscribe(event, callback) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, []);
    this.#listeners.get(event).push(callback);
  }

  emit(event, payload) {
    this.#listeners.get(event)?.forEach(cb => cb(payload));
  }
}