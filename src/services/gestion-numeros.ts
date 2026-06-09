import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GestionNumeros {

  // Definir un array de numeros
  public numeros: number[] = [10, 60, 76, 29.5, 61];

  // Todas estas funciones por defecto son publicas
  // Método encargado de agregar un numero en la parte inicial del array => 25
  public agregarNumeroInicio(): void{
    this.numeros.unshift(25);
  }

  // Método encargado de eliminar el ultimo numero del array
  public eliminarUltimoNumero(): void{
    this.numeros.pop();
  }

  // private validaNumeroIngreso(numeroValidar: number){

  // }
}