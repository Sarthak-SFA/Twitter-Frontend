import { getTweets, addTweet, addReply } from "../../shared/services/api";
import type {
  CreateReplyRequest,
  CreateTweetRequest,
  ReplyDto,
  TweetDto
} from "../../shared/types/Master";
import { getloggedInUserName } from "../auth/queries";
import { useQuery } from "@tanstack/react-query";

export function useTweets() {
  return useQuery({
    queryKey: ["tweets"],
    queryFn: getTweets,
    refetchInterval: 3000, 
    refetchOnWindowFocus: true
  });
}

export async function createTweet(content: string): Promise<TweetDto> {
  const request: CreateTweetRequest = {
    loggedInUserName: getloggedInUserName(),
    content
  };

  return await addTweet(request);
}

export async function createReply(tweetId: number, content: string): Promise<ReplyDto> {
  const request: CreateReplyRequest = {
    loggedInUserName: getloggedInUserName(),
    content
  };

  return await addReply(tweetId, request);
}