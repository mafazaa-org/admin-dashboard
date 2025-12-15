import { AuthResponse, AuthUser } from "@/shared/types/auth.types";

const API_BASE_URL = "https://mafazaa-backend-production.up.railway.app";

const AUTH_TOKEN_KEY = "mafazaa_token";

export const getStoredToken = () => {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(AUTH_TOKEN_KEY);
};

export const storeToken = (token: string) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const clearToken = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
};

const buildUserFromResponse = (res: AuthResponse): { user: AuthUser; token: string } => {
  const token = res.data.token;

  const user: AuthUser = {
    _id: res.data._id,
    name: res.data.name,
    role: res.data.role,
    isGuest: res.data.isGuest,
  };

  return { user, token };
};

export const signupGuest = async (): Promise<{ user: AuthUser; token: string }> => {
  const response = await fetch(`${API_BASE_URL}/auth/signup?by=guest`, {
    method: "POST",
    headers: {
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("فشل إنشاء جلسة زائر");
  }

  const data = (await response.json()) as AuthResponse;
  return buildUserFromResponse(data);
};

export const login = async (
  name: string,
  password: string
): Promise<{ user: AuthUser; token: string }> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, password }),
  });

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error("بيانات تسجيل الدخول غير صحيحة");
    }
    throw new Error("فشل تسجيل الدخول");
  }

  const data = (await response.json()) as AuthResponse;
  return buildUserFromResponse(data);
};

export const getMe = async (token: string): Promise<AuthUser> => {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("تعذر التحقق من الجلسة");
  }

  const data = (await response.json()) as AuthResponse;
  return {
    _id: data.data._id,
    name: data.data.name,
    role: data.data.role,
    isGuest: data.data.isGuest,
  };
};



