import { getTweets, addTweet, addReply } from "../../shared/services/api";
import type { CreateReplyRequest, CreateTweetRequest, ReplyDto, TweetDto } from "../../shared/types/Master";
import { getloggedInUserName } from "../auth/queries";


export async function getAllTweets(): Promise<TweetDto[]> {
  return await getTweets();
}

export async function createTweet(content: string): Promise<TweetDto> {
  const request: CreateTweetRequest = {
    loggedInUserName: getloggedInUserName(),
    content
  };

  console.log("Tweet Request:", request);
  console.log("Content:", content);

  return await addTweet(request);
}

export async function createReply(tweetId: number, content: string): Promise<ReplyDto> {
  const request: CreateReplyRequest = {
    loggedInUserName: getloggedInUserName(),
    content
  };

  console.log("Reply Request:", request);
  console.log("Tweet ID:", tweetId);

  return await addReply(tweetId, request);
}