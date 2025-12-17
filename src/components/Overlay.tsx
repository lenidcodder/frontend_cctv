import { useOverlay } from "../context/OverlayContext";
import "../styles/overlay.css";

export const Overlay = () => {
  const { isOpen, content, closeOverlay } = useOverlay();

  return (
    <div
      className={`overlay ${isOpen ? "overlay-open" : ""}`}
      onClick={closeOverlay}
    >
      <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
        {content}
      </div>
    </div>
  );
};
