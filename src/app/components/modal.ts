import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-modal-producto',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush, // Sincronizado con la estrategia OnPush del padre
  template: `
    @if (mostrar) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
        
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 border border-gray-100">
          
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold text-gray-800">Nuevo Producto</h3>
            <button (click)="cerrar()" class="text-gray-400 hover:text-gray-600 font-bold text-2xl transition">&times;</button>
          </div>

          <form (ngSubmit)="guardar()" #productoForm="ngForm" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Nombre del Producto</label>
              <input type="text" name="name" [(ngModel)]="nuevoProducto.name" required class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Ej: Manzanas">
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Categoría</label>
              <input type="text" name="category" [(ngModel)]="nuevoProducto.category" required class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Ej: Frutas">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Precio ($)</label>
                <input type="number" name="price" [(ngModel)]="nuevoProducto.price" required min="0" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="0.00">
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Stock Inicial</label>
                <input type="number" name="stock" [(ngModel)]="nuevoProducto.stock" required min="0" class="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="0">
              </div>
            </div>

            <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100 mt-6">
              <button type="button" (click)="cerrar()" class="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition">
                Cancelar
              </button>
              <button type="submit" [disabled]="!productoForm.valid" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg shadow transition">
                Guardar Producto
              </button>
            </div>
          </form>

        </div>
      </div>
    }
  `
})
export class ModalProductoComponent {
  @Input() mostrar: boolean = false;
  @Output() alCerrar = new EventEmitter<void>();
  @Output() alGuardar = new EventEmitter<Product>();

  nuevoProducto = { name: '', category: '', price: 0, stock: 0 };

  cerrar() {
    this.alCerrar.emit();
    this.nuevoProducto = { name: '', category: '', price: 0, stock: 0 };
  }

  guardar() {
    const productoCompleto: Product = {
      id: Date.now(), 
      name: this.nuevoProducto.name,
      category: this.nuevoProducto.category,
      price: this.nuevoProducto.price,
      stock: this.nuevoProducto.stock
    };

    this.alGuardar.emit(productoCompleto);
    this.cerrar();
  }
}