import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { UserHandleDto } from "../../../shared/types/Master";
import {followProfile, unfollowProfile, getUserProfile, checkIsFollowing, useFollowers, useFollowing} from "../queries";
import { getloggedInUserName } from "../../auth/queries";
import Loader from "../../../shared/components/loader";
import ProfileHeader from "../components/profileheader";
import TweetCard from "../../../shared/components/cards/tweetcard";
import "./index.css";

export default function ProfileViewPage() {
  const { userName } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserHandleDto | null>(null);
  const [loading, setLoading] = useState(true);

  const [isFollowing, setIsFollowing] = useState(false);
  const [message, setMessage] = useState("");

  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);

  const { data: followers = [] } = useFollowers(profile?.userName ?? "");
  const { data: following = [] } = useFollowing(profile?.userName ?? "");

  async function loadProfile(): Promise<void> {
    if (!userName) return;

    try {
      setLoading(true);

      const result = await getUserProfile(userName);
      setProfile(result);

      const followStatus = await checkIsFollowing(userName);
      setIsFollowing(followStatus);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleFollow(): Promise<void> {
    if (!profile) return;

    try {
      if (isFollowing) {
        await unfollowProfile(profile.userName);
        setMessage("Unfollowed");
      } else {
        await followProfile(profile.userName);
        setMessage("Followed");
      }

      setIsFollowing(prev => !prev);
    } catch {
      setMessage("Error occurred while updating follow status.");
    }
  }

  function openFollowers() {
    setShowFollowers(true);
  }

  function openFollowing() {
    setShowFollowing(true);
  }

  useEffect(() => {
    loadProfile();
  }, [userName]);

  if (loading) return <Loader />;
  if (!profile) return <p>User not found</p>;

  const currentUserName = getloggedInUserName();

  const isOwnProfile =
    currentUserName?.toLowerCase() === profile.userName.toLowerCase();

  return (
    <div>

      <ProfileHeader
        profile={profile}
        onFollow={handleFollow}
        message={message}
        isFollowing={isFollowing}
        isOwnProfile={isOwnProfile}
        onFollowersClick={openFollowers}
        onFollowingClick={openFollowing}
      />

      {showFollowers && (
        <div className="modal">
          <h3>Followers</h3>

          {followers.length === 0 && <p>No followers</p>}

          {followers.map(user => (
            <div
              key={user.userName}
              className="user-item"
              onClick={() => {
                setShowFollowers(false);
                navigate(`/profile/${user.userName}`);
              }}
            >
              @{user.userName} - {user.name}
            </div>
          ))}

          <button onClick={() => setShowFollowers(false)}
                     style={{
                      marginTop: "12px",
                      cursor: "pointer",
                      backgroundColor: isFollowing ? "#444" : "#000",
                      color: "#fff",
                      padding: "10px 20px",
                      borderRadius: "8px",
                      border: "none",
                      fontWeight: "bold"
                  }}>Close</button>
        </div>
      )}

      {showFollowing && (
        <div className="modal">
          <h3>Following</h3>

          {following.length === 0 && <p>No following</p>}

          {following.map(user => (
            <div
              key={user.userName}
              className="user-item"
              onClick={() => {
                setShowFollowing(false);
                navigate(`/profile/${user.userName}`);
              }}
            >
              @{user.userName} - {user.name}
            </div>
          ))}

          <button onClick={() => setShowFollowing(false)}
                   style={{
                      marginTop: "12px",
                      cursor: "pointer",
                      backgroundColor: isFollowing ? "#444" : "#000",
                      color: "#fff",
                      padding: "10px 20px",
                      borderRadius: "8px",
                      border: "none",
                      fontWeight: "bold"
                          }}>Close</button>
        </div>
      )}

      <div className="profile-tweets">
        {profile.tweets.map(tweet => (
          <TweetCard key={tweet.id} tweet={tweet} onRefresh={loadProfile} />
        ))}
      </div>

    </div>
  );
}