import { apiRequest } from "@/lib/api";
import { saveUser } from "@/lib/auth";

export type UserProfile = {
  id: string;
  name: string;
  email?: string;
  country?: string;
  language?: string;
  major?: string;
  interests?: string[];
  bio?: string;
  avatar?: string;
  role?: string;
  updatedAt?: unknown;
};

export type UserProfileUpdate = {
  name?: string;
  country?: string;
  language?: string;
  major?: string;
  interests?: string[];
  bio?: string;
  avatar?: string;
};

export function getMe() {
  return apiRequest<UserProfile>("/users/me");
}

export function getUserById(id: string) {
  return apiRequest<UserProfile>(`/users/${id}`);
}

export async function updateMe(updates: UserProfileUpdate) {
  const response = await apiRequest<{ message: string; updates: UserProfileUpdate }>("/users/me", {
    method: "PUT",
    body: JSON.stringify(updates),
  });
  const current = await getMe();
  saveUser({
    ...current,
    nationality: current.country,
    field: current.major,
    isMentor: current.role === "mentor",
  });
  return { ...response, user: current };
}
