import { Component, Input } from "@angular/core";
import { Book } from "../../models/book.model";
import { CartService } from "../../services/cart.service";

@Component({
  selector: "app-book-item",
  templateUrl: "./book-item.component.html",
  styleUrls: ["./book-item.component.scss"],
})
export class BookItemComponent {
  @Input() book!: Book;

  constructor(private cartService: CartService) {}

  // Acepta un parámetro opcional o usa this.book
  addToCart(book?: Book): void {
    const b = book || this.book;
    if (b) {
      this.cartService.addToCart(b);
    }
  }
}
