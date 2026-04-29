export type { TweetDto, CreateReplyRequest, CreateTweetRequest, ReplyDto, AddTweetFormValues } from "./tweet";

export interface RegisterUserRequest {
  userName: string;
  name: string;
  password: string;
}

export interface LoginUserRequest {
  userName: string;
  password: string;
}

export interface UserLoginDto {
  id: number;
  userName: string;
  name: string;
}

export interface RegisterUserRequest {
  userName: string;
  name: string;
  password: string;
}

export interface LoginUserRequest {
  userName: string;
  password: string;
}

export interface UserLoginDto {
  id: number;
  userName: string;
  name: string;
}

export interface ReplyDto {
  id: number;
  userName: string;
  name: string;
  content: string;
}

export interface TweetDto {
  id: number;
  userName: string;
  name: string;
  content: string;
  replies: ReplyDto[];
}

export interface CreateTweetRequest {
  loggedInUserName: string;
  content: string;
}

export interface CreateReplyRequest {
  loggedInUserName: string;
  content: string;
}

export interface UserSearchDto {
  userName: string;
  name: string;
}

export interface UserHandleDto {
  userName: string;
  name: string;
  followersCount: number;
  followingCount: number;
  tweets: TweetDto[];
}

export interface FollowUserRequest {
  loggedInUserName: string;
}

export interface AddTweetFormValues {
  content: string;
}

export interface ReplyFormProps {
  tweetId: number;
  onSuccess: () => Promise<void>;
}

export interface ReplyFormValues {
  content: string;
}

