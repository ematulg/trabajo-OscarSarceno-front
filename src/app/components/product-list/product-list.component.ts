import { ChangeDetectorRef, Component, EventEmitter, inject, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from "@angular/material/icon";
import { distinctUntilChanged, startWith } from 'rxjs';
import type { ProductList } from '../../interfaces/inventory/product-list.interface';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'table-product-list',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, MatIconModule, MatTableModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit, OnChanges {

  private _cdr = inject(ChangeDetectorRef); 

  @Input() products: ProductList[] = [];
  @Input() columns: 'withPrice' | 'withoutPrice' = 'withoutPrice';
  @Output() addProductEvent = new EventEmitter<ProductList>();

  searchControl = new FormControl('');

  displayedColumns: string[] = ['product', 'sku', 'stock', 'actions'];
  dsProducts = new MatTableDataSource<ProductList>([]);

  ngOnInit(): void {
    this.configColumns();
    this.setupFilter(); // Configurar búsqueda y predicado antes de cargar datos
    // Suscribirse a cambios del input de búsqueda
    this.searchControl.valueChanges
      ?.pipe(
        startWith(this.searchControl.value ?? ''),
        distinctUntilChanged()
      )
      .subscribe(term => this.applyFilter(term ?? ''));
    this.dsProducts.data = this.products;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['products']) {
      console.log('Hijo recibió products:', this.products);
      this.dsProducts.data = this.products;
      this._cdr.detectChanges();
    }
  }

  configColumns(): void {
    if (this.columns === 'withPrice') {
      this.displayedColumns = ['product', 'sku', 'price', 'stock', 'actions'];
    } else {
      this.displayedColumns = ['product', 'sku', 'stock', 'actions'];
    }
  }





  applyFilter(term: string): void {
    this.dsProducts.filter = (term ?? '').trim().toLowerCase();
    if (this.dsProducts.paginator) {
      this.dsProducts.paginator.firstPage(); // Reset página
    }
  }

  onAddProduct(element: ProductList): void {
    this.addProductEvent.emit(element);
  }


  private setupFilter(): void {
    // Búsqueda en múltiples columnas
    this.dsProducts.filterPredicate = (data: ProductList, filter: string) => {
      if (!filter) return true;
      const term = filter.trim().toLowerCase();
      return [
        data.productName,
        data.sku,
      ]
        .filter(v => v !== null && v !== undefined)
        .some(v => String(v).toLowerCase().includes(term));
    };
  }

}
