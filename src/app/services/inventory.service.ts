import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { InventoryResponse } from '../interfaces/inventory/inventory.interface';
import { CreateMovementRequest } from '../interfaces/inventory/create-movement';
import { CreateInvoiceRequest } from '../interfaces/inventory/create-invoice.interface';
import { DashboardResponse } from '../interfaces/inventory/dashboard.interface';
import { ProductsStockMin } from '../interfaces/inventory/products-stock-min.interface';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private http = inject(HttpClient);
	private router = inject(Router);
	private readonly API_URL = environment.apiUrl;

  getInventory(): Observable<InventoryResponse[]> {
    return this.http.get<InventoryResponse[]>(`${this.API_URL}/inventory`);
  }

  createMovement(data: CreateMovementRequest): Observable<{message: string}> {
    return this.http.post<{message: string}>(`${this.API_URL}/inventory`, data);
  }

  createInvoice(data: CreateInvoiceRequest): Observable<{message: string}> {
    return this.http.post<{message: string}>(`${this.API_URL}/inventory/invoice`, data);
  }

  getDashboard(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(`${this.API_URL}/inventory/dashboard`);
  }

  getProductsStockMin(): Observable<ProductsStockMin[]> {
    return this.http.get<ProductsStockMin[]>(`${this.API_URL}/inventory/products-min-stock8`);
  }
}