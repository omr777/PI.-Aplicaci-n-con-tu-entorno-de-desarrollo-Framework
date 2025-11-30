import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class ChefService {

  private apiUrl = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

  constructor() { }

  getRecetas(nombrePlatillo: string) {
    return axios.get(this.apiUrl + nombrePlatillo);
  }
}