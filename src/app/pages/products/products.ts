import { ChangeDetectionStrategy, Component } from '@angular/core';
// 1. Definimos la estructura que tendrá cada producto
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}
@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {
  products: Product[] = [
    { id: 1, name: 'Refresco de Cola 600ml', category: 'Bebidas', price: 18, stock: 24 },
    { id: 2, name: 'Papas Fritas Saladas', category: 'Botanas', price: 15, stock: 12 },
    { id: 3, name: 'Galletas de Chocolate', category: 'Galletas', price: 17, stock: 4 },
    { id: 4, name: 'Leche Entera 1L', category: 'Lácteos', price: 26, stock: 8 }
  ];
}
