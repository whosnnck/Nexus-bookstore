import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Book } from "../models/book.model";

@Injectable({
  providedIn: "root",
})
export class BookService {
  private books: Book[] = [
    {
      id: 1,
      title: "El viaje del alma",
      author: "María Pérez",
      year: 2019,
      category: "Ficción",
      imageUrl:
        "https://hotmart.s3.amazonaws.com/product_pictures/ede2efaf-bab6-4a86-ad75-2e4c6f7e6fd2/ElViajedelAlmaFinal.png",
      description: "Una novela sobre la búsqueda de los sueños.",
      price: 12.99,
    },
    {
      id: 2,
      title: "Cien años de soledad",
      author: "Gabriel García Márquez",
      year: 1967,
      category: "Clásicos",
      imageUrl:
        "https://indiehoy.com/wp-content/uploads/2024/04/100-anos-de-soledad-.jpg",
      description: "La historia de la familia Buendía en el pueblo de Macondo.",
      price: 18.5,
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      year: 1949,
      category: "Distopía",
      imageUrl:
        "https://cdn.kobo.com/book-images/c9472126-7f96-402d-ba57-5ba4c0f4b238/1200/1200/False/nineteen-eighty-four-1984-george.jpg",
      description: "Una novela sobre un futuro totalitario.",
      price: 9.75,
    },
  ];

  constructor() {}

  searchBooks(
    title?: string,
    author?: string,
    year?: number,
    category?: string
  ): Observable<Book[]> {
    const t = (title || "").toLowerCase();
    const a = (author || "").toLowerCase();
    const c = (category || "").toLowerCase();
    const y = year;

    const results = this.books.filter((b) => {
      const matchTitle = t ? b.title.toLowerCase().includes(t) : true;
      const matchAuthor = a ? b.author.toLowerCase().includes(a) : true;
      const matchCategory = c ? b.category.toLowerCase().includes(c) : true;
      const matchYear = y ? b.year === y : true;
      return matchTitle && matchAuthor && matchCategory && matchYear;
    });

    return of(results);
  }

  getAll(): Observable<Book[]> {
    return of(this.books);
  }

  getById(id: number): Observable<Book | undefined> {
    return of(this.books.find((b) => b.id === id));
  }
}
