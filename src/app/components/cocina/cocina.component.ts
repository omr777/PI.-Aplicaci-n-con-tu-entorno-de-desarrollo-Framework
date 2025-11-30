import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   
import { ChefService } from '../../services/chef.service';

@Component({
  selector: 'app-cocina',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  // CORRECCIÓN IMPORTANTE: Nombres completos de los archivos
  templateUrl: './cocina.component.html', 
  styleUrls: ['./cocina.component.css']
})
export class CocinaComponent {

  recetas: any[] = [];
  busqueda: string = '';

  constructor(private chefService: ChefService) {}

  buscarRecetas() {
    if(this.busqueda.trim() === '') return;

    this.chefService.getRecetas(this.busqueda)
      .then(respuesta => {
        this.recetas = respuesta.data.meals;
        console.log(this.recetas);
      })
      .catch(error => {
        console.error("Error en la cocina:", error);
      });
  }
}