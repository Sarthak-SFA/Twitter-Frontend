import "./index.css";
import Loader from "../../../shared/components/loader";
import TweetCard from "../../../shared/components/cards/tweetcard";
import { useTweets } from "../queries";
import { useQueryClient } from "@tanstack/react-query";

export default function TweetListPage() {
  const { data: tweets, isLoading } = useTweets();
  const queryClient = useQueryClient();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="tweet-page-shell">
      <section className="tweet-feed">
        <div className="feed-topbar">
          <h1>Home</h1>
          <p>Latest conversations and replies</p>
        </div>

        <div className="tweet-list">
          {tweets?.map((tweet) => (
            <TweetCard
              key={tweet.id}
              tweet={tweet}
              onRefresh={async () =>
                queryClient.invalidateQueries({ queryKey: ["tweets"] })
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}