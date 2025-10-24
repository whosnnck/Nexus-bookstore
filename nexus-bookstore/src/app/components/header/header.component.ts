import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { CartService } from "../../services/cart.service";

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent {
  title = "Nexus Bookstore";
  query = "";

  constructor(private router: Router, private cartService: CartService) {}

  get cartCount(): number {
    return this.cartService.getItems().length;
  }

  navigateToHome() {
    // lógica para navegar a la página de inicio
  }

  navigateToSearch() {
    this.router.navigate(["/search"]);
  }

  navigateToCart() {
    this.router.navigate(["/cart"]);
  }

  onSearch(): void {
    // navigate to search page with query params
    if (this.query && this.query.trim().length) {
      this.router.navigate(["/search"], { queryParams: { q: this.query } });
    } else {
      this.router.navigate(["/search"]);
    }
  }
}
