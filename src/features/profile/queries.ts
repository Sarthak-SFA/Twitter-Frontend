import { followUser, getProfile } from "../../shared/services/api";
import type { FollowUserRequest, UserHandleDto } from "../../shared/types/Master";
import { getloggedInUserName } from "../auth/queries";


export async function getUserProfile(userName: string): Promise<UserHandleDto> {
  return await getProfile(userName);
}

export async function followProfile(userName: string): Promise<void> {
  const request: FollowUserRequest = {
    loggedInUserName: getloggedInUserName()
  };

  await followUser(userName, request);
}