export interface CreateProductRequest {
    name: string;
    sku: string;
    description: string;
    price: number;
    categoryId: number;
}