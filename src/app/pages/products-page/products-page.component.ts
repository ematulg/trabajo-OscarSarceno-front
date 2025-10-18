import { AfterViewInit, Component, signal, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule, MatTableDataSource} from '@angular/material/table';
import { MatButton } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from "@angular/material/tooltip";

interface Product {
  product_id: number;
  product_name: string;
  sku: string;
  description: string;
  price: number;
  category: string;
  status: string;
}

const ELEMENT_DATA: Product[] = [
  {product_id: 1, product_name: 'Laptop', sku: 'LP1001', description: 'High performance laptop', price: 1200, category: 'Electronics', status: 'Available'},
  {product_id: 2, product_name: 'Smartphone', sku: 'SP2001', description: 'Latest model smartphone', price: 800, category: 'Electronics', status: 'Out of Stock'},
  {product_id: 3, product_name: 'Desk Chair', sku: 'DC3001', description: 'Ergonomic office chair', price: 150, category: 'Furniture', status: 'Available'},
  {product_id: 4, product_name: 'Wireless Mouse', sku: 'WM4001', description: 'Bluetooth wireless mouse', price: 40, category: 'Accessories', status: 'Available'},
  {product_id: 5, product_name: 'Monitor', sku: 'MN5001', description: '24-inch HD monitor', price: 200, category: 'Electronics', status: 'Discontinued'},
  {product_id: 6, product_name: 'Laptop', sku: 'LP1001', description: 'High performance laptop', price: 1200, category: 'Electronics', status: 'Available'},
  {product_id: 7, product_name: 'Smartphone', sku: 'SP2001', description: 'Latest model smartphone', price: 800, category: 'Electronics', status: 'Out of Stock'},
  {product_id: 8, product_name: 'Desk Chair', sku: 'DC3001', description: 'Ergonomic office chair', price: 150, category: 'Furniture', status: 'Available'},
  {product_id: 9, product_name: 'Wireless Mouse', sku: 'WM4001', description: 'Bluetooth wireless mouse', price: 40, category: 'Accessories', status: 'Available'},
  {product_id: 10, product_name: 'Monitor', sku: 'MN5001', description: '24-inch HD monitor', price: 200, category: 'Electronics', status: 'Discontinued'},
  {product_id: 11, product_name: 'Laptop', sku: 'LP1001', description: 'High performance laptop', price: 1200, category: 'Electronics', status: 'Available'},
  {product_id: 12, product_name: 'Smartphone', sku: 'SP2001', description: 'Latest model smartphone', price: 800, category: 'Electronics', status: 'Out of Stock'},
  {product_id: 13, product_name: 'Desk Chair', sku: 'DC3001', description: 'Ergonomic office chair', price: 150, category: 'Furniture', status: 'Available'},
  {product_id: 14, product_name: 'Wireless Mouse', sku: 'WM4001', description: 'Bluetooth wireless mouse', price: 40, category: 'Accessories', status: 'Available'},
  {product_id: 15, product_name: 'Monitor', sku: 'MN5001', description: '24-inch HD monitor', price: 200, category: 'Electronics', status: 'Discontinued'},
];

@Component({
  selector: 'app-products-page',
  imports: [MatTableModule, MatPaginatorModule, MatButton, MatIconModule, MatFormField, MatFormFieldModule, MatInputModule, MatTooltipModule],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.scss'
})
export default class ProductsPageComponent implements AfterViewInit {

  title = signal<string>('Listado de Productos');
  show = signal<string>('table');

  displayedColumns: string[] = ['product_id', 'product_name', 'sku', 'description', 'price', 'category', 'status', 'actions'];
  dataSource = new MatTableDataSource<Product>(ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  onAddProduct(): void {
    this.title.set('Agregar Nuevo Producto');
    this.show.set('formAdd');
  }

  onEditProduct(element: Product): void {
    this.title.set(`Editar Producto:  ${element.sku} - ${element.product_name}`);
    this.show.set('formEdit');
  }

  onBack(): void {
    this.title.set('Listado de Productos');
    this.show.set('table');
  }

}
