export class SearchFilterPipe {
  transform(books: any[], searchTerm: string): any[] {
    if (!books || !searchTerm) {
      return books;
    }
    searchTerm = searchTerm.toLowerCase();
    return books.filter(book =>
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      book.year.toString().includes(searchTerm) ||
      book.category.toLowerCase().includes(searchTerm)
    );
  }
}