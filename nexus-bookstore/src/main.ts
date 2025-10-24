import { enableProdMode } from "@angular/core";
import { platformBrowserDynamic } from "@angular/platform-browser-dynamic";
import { AppModule } from "./app/app.module";

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .then((moduleRef) => {
    // Log successful bootstrap for debugging
    console.info(
      "Angular bootstrap successful",
      moduleRef?.instance?.constructor?.name || moduleRef
    );
    return moduleRef;
  })
  .catch((err) => {
    // Expande información del error para depuración
    console.error(
      "Bootstrap error NG:",
      err && err.message ? err.message : err
    );
    console.error(err);
    if (err && err.stack) console.error(err.stack);
  });
