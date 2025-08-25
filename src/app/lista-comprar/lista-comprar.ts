import { Component } from '@angular/core';
import{ FormsModule } from'@angular/forms';
import { ItemLista } from'./itemlista';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-lista-comprar',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-comprar.html',
  styleUrl: './lista-comprar.scss'
})
export class ListaComprar {

  item: string =' ';
  lista: ItemLista[] = [];

  adicionarItem(){
    let itemLista = new ItemLista();
    itemLista.nome =this.item;
    itemLista.id = this.lista.length + 1;

    this.lista.push(itemLista);
    
    this.item ='';

  }

}
