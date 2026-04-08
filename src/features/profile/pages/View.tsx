import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { UserHandleDto } from "../../../shared/types/Master";
import { followProfile, getUserProfile } from "../queries";
import { getLoggedInUser } from "../../auth/queries";
import Loader from "../../../shared/components/loader";
import ProfileHeader from "../components/profileheader";
import TweetCard from "../../../shared/components/cards/tweetcard";
import "./index.css";

export default function ProfileViewPage() {
  const { userName } = useParams();
  const [profile, setProfile] = useState<UserHandleDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadProfile(): Promise<void> {
    if (!userName) {
      return;
    }

    try {
      setLoading(true);
      const result = await getUserProfile(userName);
      setProfile(result);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleFollow(): Promise<void> {
    if (!profile) {
      return;
    }

    if (!getLoggedInUser()) {
      setMessage("Please login first to follow user.");
      return;
    }

    try {
      await followProfile(profile.userName);
      setMessage("User followed successfully.");
      await loadProfile();
    } catch {
      setMessage("Unable to follow user.");
    }
  }

  useEffect(() => {
    loadProfile();
  }, [userName]);

  if (loading) {
    return <Loader />;
  }

  if (!profile) {
    return <p>User not found.</p>;
  }

  return (
    <div>
      <ProfileHeader profile={profile} onFollow={handleFollow} message={message} />
      <div className="profile-tweets">
        {profile.tweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} onRefresh={loadProfile} />
        ))}
      </div>
    </div>
  );
}