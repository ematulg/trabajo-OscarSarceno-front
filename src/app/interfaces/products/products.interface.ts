export interface SupplierInfo {
    supplierId: number;
    supplierName: string;
    purchasePrice: number;
}

export interface ProductsResponse {
    productId: number;
    name: string;
    sku: string;
    description: string;
    price: number;
    categoryId: number;
    categoryName: string;
    suppliers: SupplierInfo[];
    isActive: boolean;
    createdAt: string;
}