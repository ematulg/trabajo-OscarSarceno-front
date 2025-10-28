import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { InventoryService } from '../../services/inventory.service';
import { SnackbarService } from '../../services/snackbar.service';
import { InventoryResponse } from '../../interfaces/inventory/inventory.interface';
import { ProductList } from '../../interfaces/inventory/product-list.interface';
import { ProductListComponent } from "../../components/product-list/product-list.component";
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

interface ProductOutput {
  productId: number;
  product: string;
  quantity: number;
  stock: number;
  price: number;
  subtotal: number;
}

@Component({
  selector: 'app-sales-page',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule, MatIconModule, ProductListComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './sales-page.component.html',
  styleUrl: './sales-page.component.scss'
})
export default class SalesPageComponent implements OnInit {

  private readonly _inventoryService = inject(InventoryService);
  private readonly _snackbarService = inject(SnackbarService);

  products: ProductList[] = [];
  amountTotalOutput = signal<number>(0);

  nit: FormControl = new FormControl('', [Validators.required]);
  name: FormControl = new FormControl('', [Validators.required]);
  address: FormControl = new FormControl('', [Validators.required]);

  dispColumnsAddedOutput: string[] = ['product', 'quantity', 'price', 'subtotal', 'actions'];
  dsOutput = new MatTableDataSource<ProductOutput>([]);
  outputsList: ProductOutput[] = []; // Lista de productos agregados para la salida

  ngOnInit(): void {
    this.getInventory();
  }

  private getInventory(): void {
    this._inventoryService.getInventory().subscribe({
      next: (inventory: InventoryResponse[]) => {
        this.products = this.buildProductList(inventory);
      },
      error: (error) => {
        console.error('Error fetching inventory:', error);
      }
    });
  }

  // Construir la lista de productos para el ProductListComponent
  private buildProductList(inventory: InventoryResponse[]): ProductList[] {
    const entriesList: ProductList[] = inventory.map(item => ({
      productId: item.productId,
      productName: item.productName,
      sku: item.sku,
      price: item.price,
      stock: item.stock
    }));
    return entriesList;
  }

  updQuantityOutput(product: ProductOutput, action: '+' | '-'): void {
    const targetProduct = this.outputsList.find(item => item.productId === product.productId);
    if (targetProduct) {
      if (action === '+') {
        targetProduct.quantity += 1;
      } else if (action === '-' && targetProduct.quantity > 1) {
        targetProduct.quantity -= 1;
      }
      targetProduct.subtotal = targetProduct.quantity * targetProduct.price;
      this.calcTotal();
      this.dsOutput.data = this.outputsList;
    }
  }

  // Calcula la suma de totales de compras
  private calcTotal(): void {
    this.amountTotalOutput.set(this.outputsList.reduce((total, item) => total + item.subtotal, 0));
  }

  onManualOutput(event: Event, product: ProductOutput): void {

    console.log('aca', event);

    const input = event.target as HTMLInputElement;
    let q = Number(input.value);

    if (isNaN(q) || q < 1) {
      q = 1;
    }

    product.quantity = q;
    product.subtotal = product.quantity * product.price;
    this.calcTotal();

    this.dsOutput.data = [...this.outputsList];

    // IMPORTANTÍSIMO:
    // reflejar el valor corregido en el <input> por si el user escribió 0
    input.value = String(q);
  }

  // Agrega el producto a la lista de salidas
  onAddOutput(product: ProductList): void {
    const existingProduct = this.outputsList.find(item => item.productId === product.productId);
    if (existingProduct) {
      this._snackbarService.openSnackBar('El producto ya está en la lista de salidas.', 'validation');
    } else {
      this.outputsList.push({
        productId: product.productId,
        product: product.productName,
        quantity: 1,
        stock: product.stock,
        price: product.price ?? 0.00, // Usar el precio del producto o 0 si es undefined
        subtotal: product.price ?? 0.00
      });
    }
    this.dsOutput.data = this.outputsList;
  }

  onSaveInvoice(): void {

    if (this.nit.invalid || this.name.invalid || this.address.invalid) {
      this._snackbarService.openSnackBar('Por favor, completa todos los campos del cliente.', 'validation');
      return;
    }
  
    if (this.outputsList.length === 0) {
      this._snackbarService.openSnackBar('La lista de productos está vacía.', 'validation');
      return;
    }

    const invoicePayload = {
      nit: this.nit.value,
      name: this.name.value,
      address: this.address.value,
      movement: {
        movementTypeId: 2, // Asumiendo 2 es para ventas
        totalAmount: this.amountTotalOutput(),
        movementDate: new Date().toISOString(),
        document: Math.floor(10000000 + Math.random() * 90000000).toString(), // Número de documento aleatorio de 8 dígitos
        serie: 'FEL-1',
        concept: 'Venta de productos',
        products: this.outputsList.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.price,
          subtotal: item.subtotal
        }))
      }
    };

    this._inventoryService.createInvoice(invoicePayload).subscribe({
      next: (response) => {
        this._snackbarService.openSnackBar('Factura creada exitosamente.', 'success');
        // Resetear el formulario y la lista de salidas
        this.nit.reset();
        this.name.reset();
        this.address.reset();
        this.outputsList = [];
        this.dsOutput.data = [];
        this.amountTotalOutput.set(0);
      },
      error: (error) => {
        console.error('Error creating invoice:', error);
        this._snackbarService.openSnackBar('Error al crear la factura.', 'error');
      }
    }); 

  }
}
