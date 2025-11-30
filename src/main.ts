import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component'; // <--- Aquí corregimos la ruta y el nombre

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));