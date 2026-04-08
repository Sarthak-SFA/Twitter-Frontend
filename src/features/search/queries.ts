import { searchUsers } from "../../shared/services/api";
import type { UserSearchDto } from "../../shared/types/Master";

export async function searchAllUsers(keyword: string): Promise<UserSearchDto[]> {
  return await searchUsers(keyword);
}