// API Client
export {
  publicApi,
  createAuthenticatedApi,
  API_BASE_URL,
  type ApiService,
} from "./client";

// Auth types
export type {
  User,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  AuthError,
} from "./types/auth";

// Order types
export type {
  OrderStatus,
  Customer,
  PackageItem,
  Order,
  CreateOrderRequest,
  UpdateOrderRequest,
  OrdersFilterParams,
  OrderApiError,
} from "./types/orders";
