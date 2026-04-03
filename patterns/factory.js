/**
 * Interface-like abstraction (JSDoc)
 * @interface ILibraryItem
 * @property {string} id
 * @property {string} title
 * @property {boolean} isAvailable
 */
export class LibraryItemFactory {
  static create(type, data) {
    const base = { id: data.id, title: data.title, isAvailable: true, ...data };
    switch (type.toLowerCase()) {
      case 'book':
        return { ...base, type: 'Book', author: data.author || 'Unknown' };
      case 'magazine':
        return { ...base, type: 'Magazine', issue: data.issue || 'N/A' };
      default:
        throw new Error(`Unknown library item type: ${type}`);
    }
  }
}