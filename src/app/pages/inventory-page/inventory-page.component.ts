import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatTabsModule } from "@angular/material/tabs";

interface ProductListSale {
  product_id: number;
  product: string;
  cost: number;
  stock: number;
}

interface ProductAdded {
  product_id: number;
  product: string;
  quantity: number;
  cost: number;
  subtotal: number;
}

const PRODUCT_LIST_SALE: ProductListSale[] = [
  {product_id: 1, product: 'Laptop', cost: 1200, stock: 5},
  {product_id: 2, product: 'Smartphone', cost: 800, stock: 10},
  {product_id: 3, product: 'Desk Chair', cost: 150, stock: 15},
  {product_id: 4, product: 'Wireless Mouse', cost: 40, stock: 25},
  {product_id: 5, product: 'Monitor', cost: 200, stock: 8},
  {product_id: 1, product: 'Laptop', cost: 1200, stock: 5},
  {product_id: 2, product: 'Smartphone', cost: 800, stock: 10},
  {product_id: 3, product: 'Desk Chair', cost: 150, stock: 15},
  {product_id: 4, product: 'Wireless Mouse', cost: 40, stock: 25},
  {product_id: 5, product: 'Monitor', cost: 200, stock: 8},
];

const PRODUCT_ADDED: ProductAdded[] = [
  {product_id: 1, product: 'Laptop', quantity: 5, cost: 1200, subtotal: 6000},
  {product_id: 2, product: 'Smartphone', quantity: 8, cost: 800, subtotal: 6400},
  {product_id: 3, product: 'Desk Chair', quantity: 12, cost: 150, subtotal: 1800},
  {product_id: 4, product: 'Wireless Mouse', quantity: 20, cost: 40, subtotal: 800},
  {product_id: 5, product: 'Monitor', quantity: 6, cost: 200, subtotal: 1200},
];

@Component({
  selector: 'app-inventory-page',
  imports: [MatTabsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule, MatIconModule],
  templateUrl: './inventory-page.component.html',
  styleUrl: './inventory-page.component.scss'
})
export default class InventoryPageComponent {

  displayedColumns: string[] = ['product', 'stock', 'cost', 'actions'];
  dataSource = new MatTableDataSource<ProductListSale>(PRODUCT_LIST_SALE);

  displayedColumnsAdded: string[] = ['product', 'quantity', 'cost', 'subtotal', 'actions'];
  dataSourceAdded = new MatTableDataSource<ProductAdded>(PRODUCT_ADDED);

}
