import { ChangeDetectionStrategy, Component, inject, OnInit, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatTabsModule } from "@angular/material/tabs";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { provideNativeDateAdapter } from '@angular/material/core';
import { InventoryService } from '../../services/inventory.service';
import { MatDivider } from "@angular/material/divider";
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SnackbarService } from '../../services/snackbar.service';
import { distinctUntilChanged, startWith } from 'rxjs';
import type { InventoryResponse } from '../../interfaces/inventory/inventory.interface';
import { ProductListComponent } from "../../components/product-list/product-list.component";
import { ProductList } from '../../interfaces/inventory/product-list.interface';

// interface ProductList {
//   productId: number;
//   productName: string;
//   sku: string;
//   stock: number;
// }

interface ProductInput {
  productId: number;
  product: string;
  quantity: number;
  stock: number;
  cost: number;
  subtotal: number;
}

interface ProductOutput {
  productId: number;
  product: string;
  quantity: number;
  stock: number;
  price: number;
  subtotal: number;
}





@Component({
  selector: 'app-inventory-page',
  imports: [MatTabsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule, MatIconModule, MatDatepickerModule, FormsModule, ReactiveFormsModule, ProductListComponent],
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inventory-page.component.html',
  styleUrl: './inventory-page.component.scss'
})
export default class InventoryPageComponent implements OnInit {

  private readonly _inventoryService = inject(InventoryService);
  private readonly _snackbarService = inject(SnackbarService);

  products: ProductList[] = [];
  amountTotalInput = signal<number>(0);
  amountTotalOutput = signal<number>(0);

  // Forms de entrada
  fechaE: FormControl = new FormControl('', [Validators.required]);
  documentoE: FormControl = new FormControl('', [Validators.required]);
  serieE: FormControl = new FormControl('', [Validators.required]);
  conceptoE: FormControl = new FormControl(0, [Validators.required, Validators.min(1)]);

  // Forms de salida
  fechaS: FormControl = new FormControl('', [Validators.required]);
  documentoS: FormControl = new FormControl('', [Validators.required]);
  serieS: FormControl = new FormControl('', [Validators.required]);
  conceptoS: FormControl = new FormControl(0, [Validators.required, Validators.min(1)]);

  displayedColumnsAdded: string[] = ['product', 'quantity', 'cost', 'subtotal', 'actions'];
  dsInput = new MatTableDataSource<ProductInput>([]);
  entriesList: ProductInput[] = []; // Lista de productos agregados para la entrada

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




  // Agrega el producto a la lista de entradas
  onAddInput(product: ProductList): void {
    const existingProduct = this.entriesList.find(item => item.productId === product.productId);
    if (existingProduct) {
      this._snackbarService.openSnackBar('El producto ya está en la lista de entradas.', 'validation');
    } else {
      this.entriesList.push({
        productId: product.productId,
        product: product.productName,
        quantity: 1,
        stock: product.stock,
        cost: 0.00, // Placeholder cost
        subtotal: 0.00
      });
    }
    this.dsInput.data = this.entriesList;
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


  onUpdateProductOutputQuantity(product: ProductInput, action: '+' | '-'): void {
    const targetProduct = this.outputsList.find(item => item.productId === product.productId);
    if (targetProduct) {
      if (action === '+') {
        targetProduct.quantity += 1;
      } else if (action === '-' && targetProduct.quantity > 1) {
        targetProduct.quantity -= 1;
      }
      targetProduct.subtotal = targetProduct.quantity * targetProduct.price;
      this.calcTotal('output');
      this.dsOutput.data = this.outputsList;
    }
  }
  





  // Calcula la suma de totales de compras
  private calcTotal(type: 'input' | 'output'): void {
    if(type === 'input') 
      this.amountTotalInput.set(this.entriesList.reduce((total, item) => total + item.subtotal, 0));
    else if (type === 'output') 
      this.amountTotalOutput.set(this.outputsList.reduce((total, item) => total + item.subtotal, 0));
  }



  updProductQuantity(product: ProductInput, action: '+' | '-'): void {
    const targetProduct = this.entriesList.find(item => item.productId === product.productId);
    if (targetProduct) {
      if (action === '+') {
        targetProduct.quantity += 1;
      } else if (action === '-' && targetProduct.quantity > 1) {
        targetProduct.quantity -= 1;
      }
      targetProduct.subtotal = targetProduct.quantity * targetProduct.cost;
      this.calcTotal('input');
      this.dsInput.data = this.entriesList;
    }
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
      this.calcTotal('output');
      this.dsOutput.data = this.outputsList;
    }
  }


    // onManualInput(event: Event, product: ProductInput): void {
    //   const input = event.target as HTMLInputElement;
    //   let q = Number(input.value);

  onManualOutput(event: Event, product: ProductOutput): void {

    console.log('aca', event);

    const input = event.target as HTMLInputElement;
    let q = Number(input.value);

    if (isNaN(q) || q < 1) {
      q = 1;
    }

    product.quantity = q;
    product.subtotal = product.quantity * product.price;
    this.calcTotal('output');

    this.dsOutput.data = [...this.outputsList];

    // IMPORTANTÍSIMO:
    // reflejar el valor corregido en el <input> por si el user escribió 0
    input.value = String(q);
  }















  onManualInput(event: Event, product: ProductInput): void {
    const input = event.target as HTMLInputElement;
    let q = Number(input.value);

    if (isNaN(q) || q < 1) {
      q = 1;
    }

    product.quantity = q;
    product.subtotal = product.quantity * product.cost;
    this.calcTotal('input');

    this.dsInput.data = [...this.entriesList];

    // IMPORTANTÍSIMO:
    // reflejar el valor corregido en el <input> por si el user escribió 0
    input.value = String(q);
  }


  onCostInput(event: Event, product: ProductInput): void {
    const input = event.target as HTMLInputElement;
    let c = Number(input.value);

    if (isNaN(c) || c < 0) {
      c = 0;
    }

    product.cost = c;
    product.subtotal = product.quantity * product.cost;
    this.calcTotal('input');

    this.dsInput.data = [...this.entriesList];

    // IMPORTANTÍSIMO:
    // reflejar el valor corregido en el <input> por si el user escribió un valor inválido
    input.value = String(c);
  }


  onRemoveProductPurchase(product: ProductInput): void {
    this.entriesList = this.entriesList.filter(item => item.productId !== product.productId);
    this.dsInput.data = this.entriesList;
  }


  onSaveEntry(): void {

    // Validar campos individuales
    if (this.fechaE.invalid || this.documentoE.invalid || this.serieE.invalid || this.conceptoE.invalid) {
      // Marcar todos como tocados para mostrar errores visuales
      this.fechaE.markAsTouched();
      this.documentoE.markAsTouched();
      this.serieE.markAsTouched();
      this.conceptoE.markAsTouched();
      this._snackbarService.openSnackBar('Debe completar todos los campos obligatorios.', 'validation');
      return;
    }

    if (this.entriesList.length === 0) {
      this._snackbarService.openSnackBar('La lista de productos está vacía.', 'validation');
      return;
    }

    const validCost = this.entriesList.every(item => item.cost > 0);
    if (!validCost) {
      this._snackbarService.openSnackBar('Todos los productos deben tener un costo mayor a 0.', 'validation');
      return;
    }

    // Construir el payload
    const movementPayload = {
      movementTypeId: 1, // Asumiendo 1 para entrada
      totalAmount: this.amountTotalInput(),
      movementDate: this.fechaE.value,
      document: this.documentoE.value,
      serie: this.serieE.value,
      concept: this.conceptoE.value,
      products: this.entriesList.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitCost: item.cost,
        subtotal: item.subtotal
      }))
    };

    console.log('movementPayload', movementPayload);

    // // Enviar al servicio
    this._inventoryService.createMovement(movementPayload).subscribe({
      next: (response) => {
        this._snackbarService.openSnackBar('Entrada de inventario guardada exitosamente.', 'success');
        // Resetear formulario y lista
        this.fechaE.reset();
        this.documentoE.reset();
        this.serieE.reset();
        this.conceptoE.reset(0);

        this.entriesList = [];
        this.dsInput.data = this.entriesList;

        this.getInventory();
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al guardar la entrada de inventario.', 'error');
      }
    });
  }


  onSaveOutPut(): void {

    // Validar campos individuales
    if (this.fechaS.invalid || this.documentoS.invalid || this.serieS.invalid || this.conceptoS.invalid) {
      // Marcar todos como tocados para mostrar errores visuales
      this.fechaS.markAsTouched();
      this.documentoS.markAsTouched();
      this.serieS.markAsTouched();
      this.conceptoS.markAsTouched();
      this._snackbarService.openSnackBar('Debe completar todos los campos obligatorios.', 'validation');
      return;
    }

    if (this.outputsList.length === 0) {
      this._snackbarService.openSnackBar('La lista de productos está vacía.', 'validation');
      return;
    }


    // Construir el payload
    const movementPayload = {
      movementTypeId: 3, // Descarte
      totalAmount: this.amountTotalOutput(),
      movementDate: this.fechaS.value,
      document: this.documentoS.value,
      serie: this.serieS.value,
      concept: this.conceptoS.value,
      products: this.outputsList.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.price,
        subtotal: item.subtotal
      }))
    };

    console.log('movementPayload', movementPayload);

    // Enviar al servicio
    this._inventoryService.createMovement(movementPayload).subscribe({
      next: (response) => {
        this._snackbarService.openSnackBar('Salida de inventario guardada exitosamente.', 'success');
        // Resetear formulario y lista
        this.fechaS.reset();
        this.documentoS.reset();
        this.serieS.reset();
        this.conceptoS.reset(0);

        this.outputsList = [];
        this.dsOutput.data = this.outputsList;

        this.getInventory();
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al guardar la salida de inventario.', 'error');
      }
    });
  }




}
