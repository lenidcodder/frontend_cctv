import { Video, Plus } from "lucide-react";
import SearchBar from "../components/Search";
import Title from "../components/Title";
import MediaCard from "../components/MediaCard";
import "../styles/cameras.css";
import { useOverlay } from "../context/OverlayContext";
import AddCameraOverlay from "../components/AddCameraOverlay";

export default function Cameras() {
  const { openOverlay, closeOverlay } = useOverlay();

  const cameras = [
    { id: 1, name: "New Camera Name", zone: "Zone XX" },
    { id: 2, name: "Camera Name", zone: "Zone XX" },
    { id: 3, name: "Camera Name", zone: "Zone XX" },
  ];

  return (
    <div className="cameras-container">
      <Title
        titleLabel="Cameras"
        titleIcon={Video}
        buttonLabel="Add Camera"
        buttonIcon={Plus}
        onClick={() => openOverlay(<AddCameraOverlay onClose={closeOverlay}/>)}
      />
      <SearchBar />

      <div className="camera-grid">
        {cameras.map((camera) => (
          <MediaCard
            key={camera.id}
            imgSrc="https://api.builder.io/api/v1/image/assets/TEMP/0e856e99f682f98298cb14251d1822c7e307f830?width=693"
            title={camera.name}
            description={camera.zone}
            showPlay={false}
          />
        ))}
      </div>
    </div>
  );
}
