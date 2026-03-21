export class User {
  constructor(
    public id: string,
    public username: string,
    public email: string
  ) {}

  getInfo(): string {
    return `User: ${this.username} (${this.email})`;
  }
}

export class AdminUser extends User {
  constructor(
    id: string,
    username: string,
    email: string,
    public permissions: string[]
  ) {
    super(id, username, email);
  }

  getInfo(): string {
    return `Admin: ${this.username} (${this.email}) - Permissions: ${this.permissions.join(', ')}`;
  }
}
