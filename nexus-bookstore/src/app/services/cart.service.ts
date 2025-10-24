import { Injectable } from "@angular/core";
import { Book } from "../models/book.model";

@Injectable({
  providedIn: "root",
})
export class CartService {
  private items: Book[] = [];

  addToCart(book: Book): void {
    this.items.push(book);
  }

  removeFromCart(bookId: number): void {
    this.items = this.items.filter((b) => b.id !== bookId);
  }

  getItems(): Book[] {
    return [...this.items];
  }

  clearCart(): void {
    this.items = [];
  }

  getTotal(): number {
    return this.items.reduce((sum, b) => sum + (b.price || 0), 0);
  }
}
