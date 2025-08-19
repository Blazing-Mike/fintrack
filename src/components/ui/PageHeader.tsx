import { ChevronDown, MoreHorizontal, Share2 } from "lucide-react";
import "./PageHeader.css";

interface PageHeaderProps {
  title?: string;
  status?: string;
  userAvatars?: Array<{
    id: string;
    name: string;
    avatar?: string;
  }>;
  additionalUsersCount?: number;
}

export default function PageHeader({
  title = "Wallet Ledger",
  status = "Active",
  userAvatars = [
    { id: "1", name: "Ava", avatar: "A" },
    { id: "2", name: "Liam", avatar: "L" },
    { id: "3", name: "Noah", avatar: "N" },
  ],
  additionalUsersCount = 12,
}: PageHeaderProps) {
  return (
    <div className="page-header-container">
      <div className="page-header-top">
        <div className="page-title-section">
          <h1 className="page-title">
            {title}
            <ChevronDown className="dropdown-arrow" size={20} />
          </h1>
          <div className="status-badge">{status}</div>
        </div>

        <div className="page-actions">
          <button className="share-button">
            <Share2 size={16} />
            Share
          </button>
          <button className="menu-button">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="user-avatars-section">
        <div className="user-avatars">
          {userAvatars.map((user) => (
            <div key={user.id} className="user-avatar" title={user.name}>
              {user.avatar || user.name.charAt(0).toUpperCase()}
            </div>
          ))}
          {additionalUsersCount > 0 && (
            <div className="additional-users">
              +{additionalUsersCount} others
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
