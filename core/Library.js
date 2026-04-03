export class Library {
  /**
   * @param {EventBus} notifier - Observer dependency
   * @param {SearchContext} searchCtx - Strategy dependency
   * @param {typeof LibraryItemFactory} factory - Factory dependency
   */
  constructor(notifier, searchCtx, factory) {
    this.notifier = notifier;
    this.searchCtx = searchCtx;
    this.factory = factory;
    this.items = [];
  }

  addItem(type, data) {
    const item = this.factory.create(type, data);
    this.items.push(item);
    return item;
  }

  search(query, strategyType = 'title') {
    if (strategyType === 'author') {
      this.searchCtx.setStrategy(new (import('../patterns/strategy.js')).AuthorSearchStrategy());
    }
    return this.searchCtx.search(this.items, query);
  }

  borrowItem(itemId, memberId) {
    const item = this.items.find(i => i.id === itemId);
    if (!item || !item.isAvailable) return false;
    item.isAvailable = false;
    this.notifier.emit('itemBorrowed', { itemId, memberId, title: item.title });
    return true;
  }

  returnItem(itemId) {
    const item = this.items.find(i => i.id === itemId);
    if (!item || item.isAvailable) return false;
    item.isAvailable = true;
    this.notifier.emit('itemReturned', { itemId, title: item.title });
    return true;
  }
}