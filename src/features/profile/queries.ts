import { useQuery } from "@tanstack/react-query";
import {
  followUser,
  unfollowUser,
  getProfile,
  isFollowing,
  getFollowers,
  getFollowing
} from "../../shared/services/api";
import type {
  FollowUserRequest,
  UserHandleDto,
  UserSearchDto
} from "../../shared/types/Master";
import { getloggedInUserName } from "../auth/queries";

export async function getUserProfile(userName: string): Promise<UserHandleDto> {
  return await getProfile(userName);
}

export async function checkIsFollowing(userName: string): Promise<boolean> {
  const loggedInUser = getloggedInUserName();
  return await isFollowing(userName, loggedInUser);
}

export async function followProfile(userName: string): Promise<void> {
  const request: FollowUserRequest = {
    loggedInUserName: getloggedInUserName()
  };

  await followUser(userName, request);
}

export async function unfollowProfile(userName: string): Promise<void> {
  const loggedInUser = getloggedInUserName();
  await unfollowUser(userName, loggedInUser);
}

export function useFollowers(userName: string, options?: any) {
  return useQuery<UserSearchDto[]>({
    queryKey: ["followers", userName],

    queryFn: async () => {
      if (!userName) return [];
      return await getFollowers(userName);
    },

    enabled: !!userName,

    refetchInterval: 3000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: true,      
    staleTime: 0,                      

    ...options
  });
}

export function useFollowing(userName: string, options?: any) {
  return useQuery<UserSearchDto[]>({
    queryKey: ["following", userName],

    queryFn: async () => {
      if (!userName) return [];
      return await getFollowing(userName);
    },

    enabled: !!userName,

    refetchInterval: 3000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: true,
    staleTime: 0,

    ...options
  });
}