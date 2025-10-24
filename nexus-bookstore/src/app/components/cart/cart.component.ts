import { Component, OnInit } from "@angular/core";
import { CartService } from "../../services/cart.service";
import { Book } from "../../models/book.model";

@Component({
  selector: "app-cart",
  templateUrl: "./cart.component.html",
  styleUrls: ["./cart.component.scss"],
})
export class CartComponent implements OnInit {
  cartItems: Book[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  private loadItems(): void {
    this.cartItems = this.cartService.getItems();
  }

  remove(item: Book): void {
    this.cartService.removeFromCart(item.id);
    this.loadItems();
  }

  // Adapter: plantilla usa removeFromCart -> exponer método con ese nombre
  removeFromCart(item: Book): void {
    this.remove(item);
  }

  clear(): void {
    this.cartService.clearCart();
    this.loadItems();
  }

  total(): number {
    return this.cartService.getTotal();
  }

  // Getter para que la plantilla pueda usar "totalPrice"
  get totalPrice(): number {
    return this.total();
  }
}
