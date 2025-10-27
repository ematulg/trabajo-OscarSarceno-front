export interface CreateMovementRequest {
    movementTypeId: number;
    totalAmount: number;
    movementDate: string;
    document: string;
    serie: string;
    concept: string;
    products: MovementProduct[];
}

export interface MovementProduct {
    productId: number;
    quantity: number;
    unitCost?: number;
    unitPrice?: number;
    subtotal: number;
}