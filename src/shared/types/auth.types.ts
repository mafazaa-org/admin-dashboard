export type UserRole = "client" | "admin" | "user";

export interface AuthUser {
  _id: string;
  name: string;
  role: UserRole;
  isGuest: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    isGuest: boolean;
    role: UserRole;
    token: string;
  };
}



