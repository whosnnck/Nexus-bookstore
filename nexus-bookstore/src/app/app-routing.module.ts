import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LandingComponent } from "./components/landing/landing.component";
import { SearchComponent } from "./components/search/search.component";
import { CartComponent } from "./components/cart/cart.component";

const routes: Routes = [
  { path: "", component: LandingComponent },
  { path: "search", component: SearchComponent },
  { path: "cart", component: CartComponent },
  { path: "**", redirectTo: "" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
