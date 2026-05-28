import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { ModalProductoComponent } from '../../components/modal'; 

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ModalProductoComponent], 
  templateUrl: './products.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {
  private cd = inject(ChangeDetectorRef);

  mostrarModalPadre = false;

  products: Product[] = [
    { id: 1, name: 'Refresco de Cola 600ml', category: 'Bebidas', price: 18, stock: 24 },
    { id: 2, name: 'Papas Fritas Saladas', category: 'Botanas', price: 15, stock: 12 },
    { id: 3, name: 'Galletas de Chocolate', category: 'Galletas', price: 17, stock: 4 },
    { id: 4, name: 'Leche Entera 1L', category: 'Lácteos', price: 26, stock: 8 }
  ];

  abrirModal(): void {
    this.mostrarModalPadre = true;
    this.cd.markForCheck(); // 🔥 CLAVE: Obliga a Angular a pintar el modal abierto
  }

  cerrarModal(): void {
    this.mostrarModalPadre = false;
    this.cd.markForCheck(); // 🔥 CLAVE: Obliga a Angular a ocultar el modal
  }

  agregarProductoALista(nuevoProducto: Product): void {
    this.products = [...this.products, nuevoProducto];
    this.cd.markForCheck();
  }

  eliminarProducto(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
    this.cd.markForCheck();
  }
}