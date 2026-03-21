import { NoteBook } from './notebook.js';
import { User } from './user.js';

export class DataStorage {
  private users: User[] = [];
  private notebooks: NoteBook[] = [];

  constructor(public storageId: string) {}

  // Aggregation: Managing external objects without full control over their lifecycle
  // The User and NoteBook can exist independently of DataStorage
  addUser(user: User): void {
    this.users.push(user);
    console.log(`Added user ${user.username} to storage ${this.storageId}`);
  }

  addNoteBook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
    console.log(`Added notebook ${notebook.name} to storage ${this.storageId}`);
  }

  findUser(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  findAllNoteBooks(): NoteBook[] {
    return this.notebooks;
  }
}
