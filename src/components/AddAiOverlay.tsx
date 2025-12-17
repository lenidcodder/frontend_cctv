import { useState } from "react";
import "../styles/addAI.css";
import { useOverlay } from "../context/OverlayContext";
import LoadingOverlay from "./LoadingOverlay";

export type AIModelType = {
  name: string;
  description: string;
};

export default function AddAIOverlay({ onClose }: { onClose: () => void }) {
  const { openOverlay, closeOverlay } = useOverlay();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // simple validation
    if (!name || !description) {
      alert("Please fill all fields");
      return;
    }

    console.log({ name, description });

    openOverlay(
      <LoadingOverlay
        timeoutMs={2500}
        onCancel={closeOverlay}
        onDone={closeOverlay}
      />
    );
  };

  return (
    <div className="overlay-background">
      <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
        <h2>New AI Model</h2>
        <form onSubmit={handleSubmit} className="ai-form">
          <div className="ai-inputs">
            <div className="ai-left">
              <label>
                Name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label>
                Description
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="ai-right">
              <div className="upload-section">
                <p>Start uploading sources</p>
                <button
                  type="button"
                  className="add-source-btn"
                  onClick={() => alert("Add source clicked")}
                >
                  + Add model
                </button>
              </div>
            </div>
          </div>

          <div className="submit-buttons">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit">
              Add AI
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
