import Button from "../../../../shared/components/buttons";

interface Props {
  profile: any;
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
      <p>
        <Button onClick={onFollowersClick} style={{ 
            cursor: "pointer",  
            backgroundColor: "darkblue",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold"
             }}>
          Followers: {profile.followersCount}
        </Button>

          {" "}

        <Button  onClick={onFollowingClick} style={{ 
            cursor: "pointer" ,
            backgroundColor: "darkblue",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold"
            }}>
          Following: {profile.followingCount}
        </Button>
      </p>

      {!isOwnProfile && (
        <button onClick={onFollow} style={{ 
            cursor: "pointer" , 
            backgroundColor: "black",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold"
            }}>
          {isFollowing ? "Unfollow" : "Follow"}
        </button>
      )}
      <p>{message}</p>
    </div>
  );
}