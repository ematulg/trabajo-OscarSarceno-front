import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';

interface ProductListSale {
  product_id: number;
  product: string;
  price: number;
  stock: number;
}

interface ProductAddedSale {
  product_id: number;
  product: string;
  quantity: number;
  subtotal: number;
}

const PRODUCT_LIST_SALE: ProductListSale[] = [
  {product_id: 1, product: 'Laptop', price: 1200, stock: 5},
  {product_id: 2, product: 'Smartphone', price: 800, stock: 10},
  {product_id: 3, product: 'Desk Chair', price: 150, stock: 15},
  {product_id: 4, product: 'Wireless Mouse', price: 40, stock: 25},
  {product_id: 5, product: 'Monitor', price: 200, stock: 8},
  {product_id: 1, product: 'Laptop', price: 1200, stock: 5},
  {product_id: 2, product: 'Smartphone', price: 800, stock: 10},
  {product_id: 3, product: 'Desk Chair', price: 150, stock: 15},
  {product_id: 4, product: 'Wireless Mouse', price: 40, stock: 25},
  {product_id: 5, product: 'Monitor', price: 200, stock: 8},
];

const PRODUCT_ADDED_SALE: ProductAddedSale[] = [
  {product_id: 1, product: 'Laptop', quantity: 2, subtotal: 2400},
  {product_id: 4, product: 'Wireless Mouse', quantity: 3, subtotal: 120},
];


@Component({
  selector: 'app-sales-page',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule, MatIconModule],
  templateUrl: './sales-page.component.html',
  styleUrl: './sales-page.component.scss'
})
export default class SalesPageComponent {
  
  displayedColumns: string[] = ['product', 'stock', 'price', 'actions'];
  dataSource = new MatTableDataSource<ProductListSale>(PRODUCT_LIST_SALE);

  displayedColumnsAdded: string[] = ['product', 'quantity', 'price', 'subtotal', 'actions'];
  dataSourceAdded = new MatTableDataSource<ProductAddedSale>(PRODUCT_ADDED_SALE);


}
