export class Note {
  constructor(
    public id: string,
    public title: string,
    public content: string,
    public authorId: string
  ) {}

  getSummary(): string {
    return `${this.title}: ${this.content.substring(0, 20)}...`;
  }
}
