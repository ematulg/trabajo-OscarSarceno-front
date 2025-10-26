export interface UpdateProductRequest {
  productId: number;
  name: string;
  sku: string;
  description: string;
  price: number;
  categoryId: number;
  isActive: boolean;
}