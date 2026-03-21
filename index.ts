import { User, AdminUser } from './src/user.js';
import { NoteBook } from './src/notebook.js';
import { DataStorage } from './src/storage.js';

console.log('--- OOP Assignment Demo (Task 15) ---');

// 1. Demonstrate Inheritance
console.log('\n--- 1. Inheritance ---');
const john = new User('1', 'john_doe', 'john@example.com');
const admin = new AdminUser('2', 'super_admin', 'admin@example.com', ['create_user', 'delete_user']);

console.log(john.getInfo());
console.log(admin.getInfo());

// 2. Demonstrate Composition (NoteBook creates Notes)
console.log('\n--- 2. Composition ---');
const myBook = new NoteBook('nb1', 'Personal Journal');
myBook.createNote('n1', 'Meeting', 'Meeting at 9 AM tomorrow', john.id);
myBook.createNote('n2', 'Idea', 'Create a new AI app', john.id);

myBook.listNotes();

// 3. Demonstrate Aggregation (DataStorage holds NoteBooks and Users)
console.log('\n--- 3. Aggregation ---');
const centralStorage = new DataStorage('S1');
centralStorage.addUser(john);
centralStorage.addUser(admin);
centralStorage.addNoteBook(myBook);

console.log(`Total Notebooks in Storage: ${centralStorage.findAllNoteBooks().length}`);

// Demonstrate relationships
const foundAdmin = centralStorage.findUser('2');
if (foundAdmin instanceof AdminUser) {
  console.log(`Found admin with permissions: ${foundAdmin.permissions.join(', ')}`);
}

console.log('\nDemo Complete.');
