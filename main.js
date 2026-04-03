import { EventBus } from './patterns/observer.js';
import { SearchContext, TitleSearchStrategy } from './patterns/strategy.js';
import { LibraryItemFactory } from './patterns/factory.js';
import { Library } from './core/Library.js';

// 1️⃣ Setup Dependencies (Dependency Injection)
const eventBus = new EventBus();
eventBus.subscribe('itemBorrowed', d => console.log(`📚 Borrowed: "${d.title}" by Member ${d.memberId}`));
eventBus.subscribe('itemReturned', d => console.log(`✅ Returned: "${d.title}"`));

const searchCtx = new SearchContext(new TitleSearchStrategy());
const itemFactory = LibraryItemFactory;

// 2️⃣ Inject into Core
const library = new Library(eventBus, searchCtx, itemFactory);

// 3️⃣ Usage
library.addItem('book', { id: 'B1', title: 'Clean Code', author: 'Robert Martin' });
library.addItem('book', { id: 'B2', title: 'Design Patterns', author: 'Gang of Four' });

console.log('\n🔍 Search by title "code":');
console.log(library.search('code'));

console.log('\n📖 Borrowing B1...');
library.borrowItem('B1', 'MEM_01');

console.log('\n🔍 Search again (should show unavailable):');
console.log(library.search('code'));

library.returnItem('B1');