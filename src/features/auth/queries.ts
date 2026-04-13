import type { UserLoginDto } from "../../shared/types/Master";

const STORAGE_KEY = "twitter_logged_user";

export function saveLoggedInUser(user: UserLoginDto): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function getLoggedInUser(): UserLoginDto | null {
  const rawValue = localStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return null;
  }
  
  try {
    return JSON.parse(rawValue) as UserLoginDto;
  } catch {
    return null;
  }
}

export function getloggedInUserName(): string {
  const user = getLoggedInUser();
  return user?.userName ?? "";
}

export function logoutUser(): void {
  localStorage.removeItem(STORAGE_KEY);
}