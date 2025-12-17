import { Play, MoreHorizontal } from "lucide-react";
import "../styles/mediaCard.css";

interface MediaCardProps {
  imgSrc: string;
  title: string;
  description: string;
  showPlay?: boolean; // optional: for videos/cameras
  onMoreClick?: () => void;
}

export default function MediaCard({
  imgSrc,
  title,
  description,
  showPlay = true,
  onMoreClick,
}: MediaCardProps) {
  return (
    <div className="media-card">
      <div className="media-preview">
        <img src={imgSrc} alt={title} className="media-img" />
        <div className="media-overlay">
          {showPlay && <Play className="play-icon" size={32} />}
          <MoreHorizontal
            className="more-icon"
            size={24}
            onClick={onMoreClick}
          />
        </div>
      </div>
      <div className="media-info">
        <h3 className="media-title">{title}</h3>
        <p className="media-description">{description}</p>
      </div>
    </div>
  );
}
