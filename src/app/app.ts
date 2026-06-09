import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaNumeros } from '../components/lista-numeros/lista-numeros';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaNumeros],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   
}