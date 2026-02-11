"use server";

import { cookies } from "next/headers";
import { AUTH_COOKIE, USER_COOKIE, COOKIE_MAX_AGE } from "./constants";
import type {
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User,
} from "@/app/lib/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export interface ActionResult {
  success: boolean;
  error?: string;
}

/**
 * Extract access token from backend response.
 * NestJS may return it as `accessToken`, `access_token`, or `token`.
 */
function extractToken(
  data: LoginResponse | RegisterResponse
): string | undefined {
  return data.accessToken || data.access_token || data.token || undefined;
}

/**
 * Server action to handle login.
 * Calls the backend, stores token + user in httpOnly cookies.
 */
export async function loginAction(
  email: string,
  password: string
): Promise<ActionResult> {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.message || "Credenciales inválidas",
      };
    }

    const data: LoginResponse = await response.json();
    const token = extractToken(data);

    if (!token) {
      console.error("Login response missing token. Keys:", Object.keys(data));
      return { success: false, error: "Error: no se recibió token del servidor" };
    }

    await setAuthCookies(token, data.user);
    return { success: true };
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "Error al iniciar sesión" };
  }
}

/**
 * Server action to handle registration.
 * Registers the user, then stores token + user in httpOnly cookies.
 */
export async function registerAction(
  userData: RegisterRequest
): Promise<ActionResult> {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.message || "Error al crear la cuenta",
      };
    }

    const data: RegisterResponse = await response.json();
    const token = extractToken(data);

    if (!token) {
      console.error("Register response missing token. Keys:", Object.keys(data));
      return { success: false, error: "Error: no se recibió token del servidor" };
    }

    await setAuthCookies(token, data.user);
    return { success: true };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: "Error al crear la cuenta" };
  }
}

/**
 * Server action to handle logout.
 * Clears auth cookies and leftover authjs cookies.
 */
export async function logoutAction(): Promise<ActionResult> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
  cookieStore.delete(USER_COOKIE);
  // Clean up leftover NextAuth cookies
  cookieStore.delete("authjs.callback-url");
  cookieStore.delete("authjs.csrf-token");
  cookieStore.delete("authjs.session-token");
  return { success: true };
}

/**
 * Server-side helper to get current auth state from cookies.
 */
export async function getAuthFromCookies(): Promise<{
  token: string | null;
  user: User | null;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value ?? null;
  const userCookie = cookieStore.get(USER_COOKIE)?.value ?? null;

  let user: User | null = null;
  if (userCookie) {
    try {
      user = JSON.parse(userCookie);
    } catch {
      user = null;
    }
  }

  return { token, user };
}

/** Helper to set both auth cookies */
async function setAuthCookies(token: string, user: User) {
  const cookieStore = await cookies();

  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });

  cookieStore.set(USER_COOKIE, JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}
