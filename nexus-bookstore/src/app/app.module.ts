import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { AppComponent } from "./app.component";
import { HeaderComponent } from "./components/header/header.component";
import { LandingComponent } from "./components/landing/landing.component";
import { SearchComponent } from "./components/search/search.component";
import { CartComponent } from "./components/cart/cart.component";
import { BookItemComponent } from "./components/book-item/book-item.component";
import { HighlightDirective } from "./directives/highlight.directive";
import { AppRoutingModule } from "./app-routing.module";

@NgModule({
  declarations: [
    HeaderComponent,
    AppComponent,
    LandingComponent,
    SearchComponent,
    CartComponent,
    BookItemComponent,
    HighlightDirective,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
