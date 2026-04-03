import { normalizeString } from '../utils/stringUtils.js';

export class TitleSearchStrategy {
  execute(items, query) {
    const q = normalizeString(query);
    return items.filter(item => normalizeString(item.title).includes(q));
  }
}

export class AuthorSearchStrategy {
  execute(items, query) {
    const q = normalizeString(query);
    return items.filter(item => normalizeString(item.author).includes(q));
  }
}

/** Context: Swaps strategies at runtime */
export class SearchContext {
  #strategy;
  constructor(strategy) { this.#strategy = strategy; }
  setStrategy(strategy) { this.#strategy = strategy; }
  search(items, query) { return this.#strategy.execute(items, query); }
}