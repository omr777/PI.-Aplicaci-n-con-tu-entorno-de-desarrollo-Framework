import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CocinaComponent } from './components/cocina/cocina.component'; // Importamos la cocina

@Component({
  selector: 'app-root',
  standalone: true,
  // Agregamos CocinaComponent a los imports
  imports: [CommonModule, RouterOutlet, CocinaComponent], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'chef-app';
}