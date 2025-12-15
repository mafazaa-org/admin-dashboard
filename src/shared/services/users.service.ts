import { User } from "@/shared/types/user.types";

const API_BASE_URL = "https://mafazaa-backend-production.up.railway.app";

export const getUsers = async (token: string): Promise<User[]> => {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("فشل جلب المستخدمين");
  }

  const data = (await response.json()) as User[];
  return data;
};

export const deleteUser = async (id: string, token: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: "DELETE",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("فشل حذف المستخدم");
  }
};



