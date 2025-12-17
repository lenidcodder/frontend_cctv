import { useState } from "react";
import "../styles/addVideo.css";
import { useOverlay } from "../context/OverlayContext";
import { Plus } from "lucide-react";
import LoadingOverlay from "./LoadingOverlay";

export default function VideoOverlay({ onClose }: { onClose: () => void }) {
  const { openOverlay, closeOverlay } = useOverlay();

  const [name, setName] = useState("TestNaAI1111");
  const [description, setDescription] = useState(
    "Velmi pekne videjko sexi cool mega bomba spica"
  );
  const [ai, setAi] = useState("YOLOv8");


    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Simple validation
      if (!name || !description || !ai) {
        alert("Please fill all required fields.");
        return;
      }
      console.log({ name, description, ai });
  
      // open loading → success overlay
      openOverlay(
        <LoadingOverlay
          timeoutMs={2500}
          onCancel={closeOverlay}
          onDone={closeOverlay}
        />
      );
  
    };


  return (
    <div className="overlay-bg" onClick={onClose}>
      <div className="overlay-card" onClick={(e) => e.stopPropagation()}>
        <div className="video-layout">
          <h1>New Video</h1>
          <form onSubmit={handleSubmit} className="video-inputs">
            <div className="video-left">
                <div>
                  <label>
                    Name
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                </div>
                
                <div>
                  <label>
                    Description
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                    />
                  </label>
                </div>

                <div>
                  <label>
                    AI
                    <select value={ai} onChange={(e) => setAi(e.target.value)}>
                      <option value="YOLOv8">YOLOv8</option>
                      <option value="YOLOv9">YOLOv9</option>
                    </select>
                  </label>
                </div>
            </div>

            <div className="video-right">
              <button type="button" onClick={() => alert("Add source clicked")}><Plus size={16}/> Add source</button>
                <p>Start uploading sources</p>
                <p>Click on “add source”</p>
                <div className="video-preview">
                  <span>Preview</span>
                  <div className="preview-grid">
                    <div className="preview-item" />
                    <div className="preview-item" />
                  </div>
                </div>
            </div>
          </form>

          <div className="submit-buttons">
            <button type="button" className="btn-cancel" onClick={closeOverlay}>
              Cancel
            </button>
            <button className="btn-compose" type="submit" onClick={handleSubmit}>Compose video</button>
          </div>
        </div>
      </div>
    </div>
  );
}