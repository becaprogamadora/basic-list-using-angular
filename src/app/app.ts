import { Component, signal } from '@angular/core';
import { ListaComprar } from './lista-comprar/lista-comprar';

@Component({
  selector: 'app-root',
  imports: [ListaComprar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('listas_compras');
}
