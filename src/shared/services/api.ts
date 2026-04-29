import type {
  ApiMessage,
  CreateReplyRequest,
  CreateTweetRequest,
  FollowUserRequest,
  LoginUserRequest,
  RegisterUserRequest,
  ReplyDto,
  TweetDto,
  UserHandleDto,
  UserLoginDto,
  UserSearchDto
} from "../types";

const API_BASE_URL = "http://localhost:5035/api/master";

async function request<TResult>(url: string, options?: RequestInit): Promise<TResult> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include", 
    ...options
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const contentType = response.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    return {} as TResult;
  }

  return await response.json();
}

export async function registerUser(requestBody: RegisterUserRequest): Promise<ApiMessage> {
  return await request<ApiMessage>("/auth/register", {
    method: "POST",
    body: JSON.stringify(requestBody)
  });
}

export async function loginUser(requestBody: LoginUserRequest): Promise<UserLoginDto> {
  return await request<UserLoginDto>("/auth/login", {
    method: "POST",
    body: JSON.stringify(requestBody)
  });
}

export async function getTweets(): Promise<TweetDto[]> {
  return await request<TweetDto[]>("/tweets");
}

export async function addTweet(requestBody: CreateTweetRequest): Promise<TweetDto> {
  return await request<TweetDto>("/tweets/add", {
    method: "POST",
    body: JSON.stringify(requestBody)
  });
}

export async function addReply(tweetId: number, requestBody: CreateReplyRequest): Promise<ReplyDto> {
  return await request<ReplyDto>(`/tweets/${tweetId}/reply`, {
    method: "POST",
    body: JSON.stringify(requestBody)
  });
}

export async function searchUsers(keyword: string): Promise<UserSearchDto[]> {
  return await request<UserSearchDto[]>(`/search/${keyword}`);
}

export async function getProfile(userName: string): Promise<UserHandleDto> {
  return await request<UserHandleDto>(`/users/${userName}`);
}

export async function followUser(targetUserName: string, requestBody: FollowUserRequest): Promise<ApiMessage> {
  return await request<ApiMessage>(`/follows/${targetUserName}`, {
    method: "POST",
    body: JSON.stringify(requestBody)
  });
}

export async function getFollowers(userName: string): Promise<UserSearchDto[]> {
  return request<UserSearchDto[]>(`/follows/followers/${userName}`);
}

export async function getFollowing(userName: string): Promise<UserSearchDto[]> {
  return request<UserSearchDto[]>(`/follows/following/${userName}`);
}

export async function isFollowing(
  userName: string,
  loggedInUser: string
): Promise<boolean> {
  return await request<boolean>(
    `/follows/isfollowing/${userName}?loggedInUser=${loggedInUser}`
  );
}

export async function unfollowUser(
  userName: string,
  loggedInUser: string
): Promise<void> {
  return request<void>(
    `/follows/unfollow/${userName}?loggedInUser=${loggedInUser}`,
    {
      method: "DELETE",
    }
  );
}