import { useEffect, useState } from "react";
import { getAllTweets } from "../queries";
import "./index.css";
import type { TweetDto } from "../../../shared/types/Master";
import Loader from "../../../shared/components/loader";
import TweetCard from "../../../shared/components/cards/tweetcard";

export default function TweetListPage() {
  const [tweets, setTweets] = useState<TweetDto[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadTweets(): Promise<void> {
    try {
      setLoading(true);
      const result = await getAllTweets();
      setTweets(result);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTweets();
  }, []);

  if (loading) {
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
          {tweets.map((tweet) => (
            <TweetCard key={tweet.id} tweet={tweet} onRefresh={loadTweets} />
          ))}
        </div>
      </section>
    </div>
  );
}