import { Image as ImageIcon, Plus } from "lucide-react";
import SearchBar from "../components/Search";
import Title from "../components/Title";
import MediaCard from "../components/MediaCard";
import "../styles/videos.css";
import { useOverlay } from "../context/OverlayContext";
import VideoOverlay from "../components/AddVideoOverlay";

export default function Videos() {
  const {openOverlay, closeOverlay} = useOverlay();

  const videos = [
    { id: 1, title: "Content title", date: "Nov 14, 2025" },
    { id: 2, title: "Content title", date: "Nov 14, 2025" },
    { id: 3, title: "Content title", date: "Nov 14, 2025" },
  ];

  return (
    <div className="videos-container">
      <Title
        titleLabel="Videos Page"
        titleIcon={ImageIcon}
        buttonLabel="Compose video"
        buttonIcon={Plus}
        onClick={() => openOverlay(<VideoOverlay onClose={closeOverlay} />)}
      />
      <SearchBar />

      <div className="video-grid">
        {videos.map((video) => (
          <MediaCard
            key={video.id}
            imgSrc="https://api.builder.io/api/v1/image/assets/TEMP/0e856e99f682f98298cb14251d1822c7e307f830?width=693"
            title={video.title}
            description={video.date}
          />
        ))}
      </div>
    </div>
  );
}
