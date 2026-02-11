// User types based on API specification
export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  birthday: string;
  whatsappPhone: string;
  createdAt: string;
  updatedAt: string;
}

// Login types
export interface LoginRequest {
  email: string;
  password: string;
}

/** Raw response from NestJS backend - field name may vary */
export interface LoginResponse {
  user: User;
  accessToken?: string;
  access_token?: string;
  token?: string;
}

// Register types
export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  birthday: string;
  whatsappPhone: string;
}

/** Raw response from NestJS backend - field name may vary */
export interface RegisterResponse {
  user: User;
  accessToken?: string;
  access_token?: string;
  token?: string;
}

// Auth error types
export interface AuthError {
  message: string;
  statusCode: number;
  error?: string;
}
