import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE, USER_COOKIE } from "@/app/lib/auth/constants";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

/**
 * GET /api/auth/me
 * Validates the stored token against the backend's /auth/me endpoint
 * and returns fresh user data + token to the client.
 */
export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) {
    return NextResponse.json(
      { user: null, accessToken: null },
      { status: 401 }
    );
  }

  try {
    // Validate token against the backend
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      // Token is invalid or expired — clear cookies
      cookieStore.delete(AUTH_COOKIE);
      cookieStore.delete(USER_COOKIE);
      return NextResponse.json(
        { user: null, accessToken: null },
        { status: 401 }
      );
    }

    const user = await response.json();
    return NextResponse.json({ user, accessToken: token });
  } catch {
    // Fallback: if backend is unreachable, try the cached user cookie
    const userCookie = cookieStore.get(USER_COOKIE)?.value;
    if (userCookie) {
      try {
        const user = JSON.parse(userCookie);
        return NextResponse.json({ user, accessToken: token });
      } catch {
        // corrupt cookie
      }
    }

    return NextResponse.json(
      { user: null, accessToken: null },
      { status: 401 }
    );
  }
}
