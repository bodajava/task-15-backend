
// 1. Base Class - User
class User {
    private id: number;
    protected name: string;
    public email: string;
    private password: string;
    public phone: string;
    private age: number;

    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        // Requirement: age (Number) (Must be between 18 and 60)
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60.");
        }
        this.age = age;
    }

    public displayInfo(): void {
        console.log(`User Info: [ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}, Age: ${this.age}]`);
    }

    public getId(): number {
        return this.id;
    }
}

// 2. Inheritance - Admin User
class Admin extends User {
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        super(id, name, email, password, phone, age);
    }

    public manageNotes(): void {
        console.log(`Admin ${this.name} is now managing notes...`);
    }
}

// 3. Class - Note
class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User; // Reference to User (Association)

    constructor(id: number, title: string, content: string, user: User) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = user;
    }

    public preview(): string {
        return this.content.length > 20 ? this.content.substring(0, 20) + "..." : this.content;
    }
}

// 4. Composition - NoteBook and Notes
class NoteBook {
    private notes: Note[] = [];

    // Composition: Notes are created and managed by the NoteBook
    public addNote(id: number, title: string, content: string, user: User): void {
        const newNote = new Note(id, title, content, user);
        this.notes.push(newNote);
    }

    public removeNote(id: number): void {
        this.notes = this.notes.filter(note => note.id !== id);
    }

    public listNotes(): void {
        console.log("Notebook contains:");
        this.notes.forEach(note => console.log(`- ${note.title}: ${note.preview()}`));
    }
}

// 5. Aggregation - User and NoteBook

class UserProfile extends User {
    private notebooks: NoteBook[] = [];

    public addNoteBook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }

    public getNoteBooks(): NoteBook[] {
        return this.notebooks;
    }
}

// 7. Generics - Data Storage
class Storage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    public getAllItems(): T[] {
        return this.items;
    }
}

// --- Example Usage / Verification ---

try {
    const user1 = new User(1, "Abdelrhman", "abdo@example.com", "pass123", "0123456789", 25);
    user1.displayInfo();

    const admin = new Admin(2, "Master Admin", "admin@system.com", "admin123", "9876543210", 30);
    admin.displayInfo();
    admin.manageNotes();

    const myNotebook = new NoteBook();
    myNotebook.addNote(101, "First Note", "This is a very long content that should be truncated in preview.", user1);
    myNotebook.addNote(102, "Second Note", "Short one.", user1);
    myNotebook.listNotes();

    // Generics example
    const userStorage = new Storage<User>();
    userStorage.addItem(user1);
    userStorage.addItem(admin);
    console.log("Users in storage:", userStorage.getAllItems().length);

} catch (error: any) {
    console.error(error.message);
}
