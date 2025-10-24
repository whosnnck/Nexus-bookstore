import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  title = "Nexus Bookstore";
  constructor() {
    // Debug: confirmar que el AppComponent llega a construirse
    // (se muestra en la consola del navegador si la app llega a este punto)
    console.log("AppComponent: constructor");
  }
}
