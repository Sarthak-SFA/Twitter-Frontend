import Button from "../../../../shared/components/buttons";
import type { UserHandleDto } from "../../../../shared/types/Master";

interface Props {
  profile: UserHandleDto;
  onFollow: () => void;
  message: string;
  isFollowing: boolean;
  isOwnProfile: boolean;
  onFollowersClick: () => void;
  onFollowingClick: () => void;
}

export default function ProfileHeader({ profile, onFollow, message, isFollowing, isOwnProfile, onFollowersClick, onFollowingClick }: Props) {
  return (
    <div className="profile-header">

      <h2>@{profile.userName}</h2>
      <p>{profile.name}</p>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        
        <Button onClick={onFollowersClick}
                style={{
                marginTop: "12px",
                cursor: "pointer",
                backgroundColor: isFollowing ? "#444" : "#000",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                fontWeight: "bold"
            }}>                   
          Followers: {profile.followersCount}
        </Button>

        <Button onClick={onFollowingClick}
            style={{
            marginTop: "12px",
            cursor: "pointer",
            backgroundColor: isFollowing ? "#444" : "#000",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold"
          }}>
          Following: {profile.followingCount}
        </Button>
      </div>

      {!isOwnProfile && (
        <button
          onClick={onFollow}
              style={{
              marginTop: "12px",
              cursor: "pointer",
              backgroundColor: isFollowing ? "#444" : "#000",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              fontWeight: "bold"
          }}>        
          {isFollowing ? "Unfollow" : "Follow"}
        </button>
      )}

      {message && (
        <p style={{ marginTop: "10px", color: "green" }}>
          {message}
        </p>
      )}
      
    </div>
  );
}