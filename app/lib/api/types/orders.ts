// Order status enum
export type OrderStatus = "Pendiente" | "Entregada";

// Customer information for orders
export interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
  department: string;
  municipality: string;
  referencePoint: string;
  instructions: string;
}

// Package item
export interface PackageItem {
  id: string;
  length: string;
  height: string;
  width: string;
  weight: string;
  content: string;
}

// Order entity from API
export interface Order {
  _id: string;
  orderNumber: string;
  pickupAddress: string;
  scheduledPickupDate: string;
  isCod: boolean;
  expectedAmount?: number;
  collectedAmount?: number;
  status: OrderStatus;
  customer: Customer;
  packageItems: PackageItem[];
  createdAt: string;
  updatedAt: string;
}

// Create order request
export interface CreateOrderRequest {
  pickupAddress: string;
  scheduledPickupDate: string;
  isCod: boolean;
  expectedAmount?: number;
  customer: Customer;
  packageItems: PackageItem[];
}

// Update order request
export interface UpdateOrderRequest {
  pickupAddress?: string;
  scheduledPickupDate?: string;
  isCod?: boolean;
  expectedAmount?: number;
  customer?: Partial<Customer>;
  packageItems?: PackageItem[];
}

// Orders filter parameters
export interface OrdersFilterParams {
  status?: OrderStatus;
  isCod?: boolean;
  startDate?: string;
  endDate?: string;
}

// API error response
export interface OrderApiError {
  message: string;
  statusCode: number;
  error?: string;
}
