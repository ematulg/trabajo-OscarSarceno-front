import { CreateMovementRequest } from "./create-movement";

export interface CreateInvoiceRequest {
    nit: string;
    name: string;
    address: string;
    movement: CreateMovementRequest;
}