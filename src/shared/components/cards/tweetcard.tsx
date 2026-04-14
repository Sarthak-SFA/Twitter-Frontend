import { Link } from "react-router-dom";
import type { TweetDto } from "../../types/Master";
import ReplyForm from "../../../features/tweets/components/forms/ReplyForm";
import "./index.css";

interface TweetCardProps {
  tweet: TweetDto;
  onRefresh: () => Promise<void>;
}

export default function TweetCard(props: TweetCardProps) {
  const { tweet, onRefresh } = props;

  return (
    <article className="tweet-card">

      <div className="tweet-user-center-block">
        <div className="tweet-avatar-small">
          {tweet.name.charAt(0).toUpperCase()}
        </div>

        <p className="tweet-name">{tweet.name}</p>

        <Link className="tweet-user" to={`/profile/${tweet.userName}`}>
          @{tweet.userName}
        </Link>
      </div>

      <div className="tweet-content-wrap">
        <p className="tweet-content">{tweet.content}</p>
      </div>

      <div className="tweet-actions">
        <span className="tweet-action-pill">
          💬 {tweet.replies.length} Replies
        </span>
      </div>

      <div className="reply-section">
        {tweet.replies.length > 0 && (
          <div className="reply-list">
            {tweet.replies.map((reply) => (
              <div key={reply.id} className="reply-card">
                <div className="reply-avatar-small">
                  {reply.name.charAt(0).toUpperCase()}
                </div>

                <div className="reply-main">
                  <p className="reply-name">{reply.name}</p>
                         <Link className="reply-user" to = {`/profile/${reply.userName}`}>
                          @{reply.userName} 
                         </Link>
                  <p className="reply-content">{reply.content}</p>
                </div>
              </div>
            ))}
          </div>
        )} 

        <div className="reply-form-box">
          <ReplyForm tweetId={tweet.id} onSuccess={onRefresh} />
        </div>
      </div>

    </article>
  );
}