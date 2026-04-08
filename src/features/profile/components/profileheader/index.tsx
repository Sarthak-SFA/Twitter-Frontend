import Button from "../../../../shared/components/buttons";
import type { UserHandleDto } from "../../../../shared/types/Master";

interface ProfileHeaderProps {
  profile: UserHandleDto;
  onFollow: () => Promise<void>;
  message: string;
}

export default function ProfileHeader(props: ProfileHeaderProps) {
  return (
    <div className="profile-card">
      <h2>@{props.profile.userName}</h2>
      <p>{props.profile.name}</p>
      <div className="profile-stats">
        <span>Followers: {props.profile.followersCount}</span>
        <span>Following: {props.profile.followingCount}</span>
      </div>
      <Button label="Follow"
               style={{
                  backgroundColor: "black",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  border: "none",
                  fontWeight: "bold",
                  cursor: "pointer"
                }} 
           onClick={props.onFollow} />
      {props.message && <p className="profile-message">{props.message}</p>}
    </div>
  );
}