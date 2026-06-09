import { Component, inject } from '@angular/core';
import { GestionNumeros } from '../../services/gestion-numeros';

@Component({
  selector: 'app-lista-numeros',
  imports: [],
  templateUrl: './lista-numeros.html',
  styleUrl: './lista-numeros.css',
})
export class ListaNumeros {

  // Esta forma de inyeccion es a partir de la version +17
  public gestionNumerosServicio = inject(GestionNumeros);
  

  // Forma (-v17) en la cual se inyectaba los servicios
  // constructor (public gestionServicio: GestionNumeros) {
  // }
}