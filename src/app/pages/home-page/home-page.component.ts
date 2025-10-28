import { Component, inject, OnInit, signal } from '@angular/core';
import { InventoryService } from '../../services/inventory.service';
import { forkJoin } from 'rxjs';
import { DashboardResponse } from '../../interfaces/inventory/dashboard.interface';
import { ProductsStockMin } from '../../interfaces/inventory/products-stock-min.interface';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export default class HomePageComponent implements OnInit {

  private readonly _inventoryService = inject(InventoryService);
  private readonly _snackbarService = inject(SnackbarService);

  dashboard = signal<DashboardResponse>({ totalProducts: 0, stockQuantity: 0, minStockProducts: 0 });
  productsMinStock = signal<ProductsStockMin[]>([]);

  ngOnInit(): void {
    this.getInitData();
  }

  getInitData(): void {
    forkJoin({
      dashboard: this._inventoryService.getDashboard(),
      productsMinStock: this._inventoryService.getProductsStockMin()
    }).subscribe({
      next: ({ dashboard, productsMinStock }) => {
        this.dashboard.set(dashboard);
        this.productsMinStock.set(productsMinStock);

        console.log('Dashboard data:', this.dashboard());
        console.log('Products with minimum stock:', this.productsMinStock());
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al cargar los datos del tablero', 'error');
      }
    });
  }


}
