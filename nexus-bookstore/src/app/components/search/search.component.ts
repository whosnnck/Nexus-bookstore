import { Component, OnInit } from "@angular/core";
import { Book } from "../../models/book.model";
import { BookService } from "../../services/book.service";

@Component({
  selector: "app-search",
  templateUrl: "./search.component.html",
  styleUrls: ["./search.component.scss"],
})
export class SearchComponent implements OnInit {
  books: Book[] = [];
  searched = false;

  // objeto utilizado por [(ngModel)] en la plantilla
  searchCriteria: {
    title: string;
    author: string;
    year?: number | null;
    category: string;
  } = {
    title: "",
    author: "",
    year: undefined,
    category: "",
  };

  categories: string[] = [
    "Ficción",
    "Clásicos",
    "Distopía",
    "Ciencia",
    "Historia",
  ];

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    // cargar todos inicialmente (opcional)
    this.bookService.getAll().subscribe((results) => (this.books = results));
  }

  searchBooks(): void {
    this.searched = true;
    const year = this.searchCriteria.year
      ? Number(this.searchCriteria.year)
      : undefined;
    this.bookService
      .searchBooks(
        this.searchCriteria.title,
        this.searchCriteria.author,
        year,
        this.searchCriteria.category
      )
      .subscribe((results: Book[]) => {
        this.books = results;
      });
  }

  clearFilters(): void {
    this.searchCriteria = {
      title: "",
      author: "",
      year: undefined,
      category: "",
    };
    this.searched = false;
    this.bookService.getAll().subscribe((results) => (this.books = results));
  }
}
