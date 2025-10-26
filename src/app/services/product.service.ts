import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import type { ProductsResponse } from '../interfaces/products/products.interface';
import type { CategoriesResponse } from '../interfaces/products/categories.interface';
import type { CreateProductRequest } from '../interfaces/products/create-product.interface';
import { ProductByIdResponse } from '../interfaces/products/product-by-id.interface';
import { UpdateProductRequest } from '../interfaces/products/update-product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);
	private router = inject(Router);
	private readonly API_URL = environment.apiUrl;

  getProducts(): Observable<ProductsResponse[]> {
    return this.http.get<ProductsResponse[]>(`${this.API_URL}/product`, { withCredentials: true });
  }

  getCategories(): Observable<CategoriesResponse[]> {
    return this.http.get<CategoriesResponse[]>(`${this.API_URL}/product/categories`, { withCredentials: true });
  }

  createProduct(data: CreateProductRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.API_URL}/product`, data, { withCredentials: true });
  }

  getProductById(id: number): Observable<ProductByIdResponse> {
    return this.http.get<ProductByIdResponse>(`${this.API_URL}/product/${id}`, { withCredentials: true });
  }

  updateProduct(data: UpdateProductRequest): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.API_URL}/product`, data, { withCredentials: true });
  }
}
