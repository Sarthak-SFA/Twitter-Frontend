import { useQuery } from "@tanstack/react-query";
import {
  followUser,
  unfollowUser,
  getProfile,
  isFollowing,
  getFollowers,
  getFollowing
} from "../../shared/services/api";

import type { UserHandleDto, UserSearchDto } from "../../shared/types/Master";

export async function getUserProfile(userName: string): Promise<UserHandleDto> {
  return await getProfile(userName);
}

export async function checkIsFollowing(userName: string): Promise<boolean> {
  return await isFollowing(userName);
}

export async function followProfile(userName: string): Promise<void> {
  await followUser(userName);
}

export async function unfollowProfile(userName: string): Promise<void> {
  await unfollowUser(userName);
}

export function useFollowers(
  userName: string,
  options?: { enabled?: boolean }
) {
  return useQuery<UserSearchDto[]>({
    queryKey: ["followers", userName],
    queryFn: () => getFollowers(userName),
    enabled: options?.enabled ?? true,
    refetchInterval: 3000,
  });
}

export function useFollowing(
  userName: string,
  options?: { enabled?: boolean }
) {
  return useQuery<UserSearchDto[]>({
    queryKey: ["following", userName],
    queryFn: () => getFollowing(userName),
    enabled: options?.enabled ?? true,
    refetchInterval: 3000,
  });
}