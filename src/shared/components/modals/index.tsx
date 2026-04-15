import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./index.css";

interface Props {
  title: string;
  users: { userName: string; name: string }[];
  onClose: () => void;
}

export default function FollowModal({ title, users, onClose }: Props) {
  const navigate = useNavigate();

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>{title}</h3>
          <button onClick={onClose}>X</button>
        </div>

        <div className="modal-list">
          {users.length === 0 ? (
            <p className="empty-text">No users found</p>
          ) : (
            users.map((u) => (
              <div
                key={u.userName}
                className="modal-user"
                onClick={() => {
                  navigate(`/profile/${u.userName}`);
                  onClose();
                }}
              >
                <div className="avatar">
                  {u.userName[0].toUpperCase()}
                </div>

                <div>
                  <p>{u.name}</p>
                  <span>@{u.userName}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}