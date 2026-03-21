import { Note } from './note.js';

export class NoteBook {
  private notes: Note[] = [];

  constructor(public id: string, public name: string) {}

  // Composition: Creating a new note within the notebook
  createNote(id: string, title: string, content: string, authorId: string): Note {
    const note = new Note(id, title, content, authorId);
    this.notes.push(note);
    return note;
  }

  removeNote(noteId: string): boolean {
    const index = this.notes.findIndex(n => n.id === noteId);
    if (index !== -1) {
      this.notes.splice(index, 1);
      return true;
    }
    return false;
  }

  getNotes(): Note[] {
    return [...this.notes];
  }

  listNotes(): void {
    console.log(`Notebook: ${this.name}`);
    this.notes.forEach(note => {
      console.log(`- ${note.getSummary()}`);
    });
  }
}
