import { useState } from "react";
import "../styles/addCamera.css";
import { useOverlay } from "../context/OverlayContext";
import LoadingOverlay from "./LoadingOverlay";

type CameraType = "IP" | "USB" | "RTSP";

export default function AddCameraOverlay({ onClose }: { onClose: () => void }) {
  const { openOverlay, closeOverlay } = useOverlay();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [zone, setZone] = useState("");
  const [type, setType] = useState<CameraType>("IP");
  const [ip, setIp] = useState("");
  const [port, setPort] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation
    if (!name || !description || !zone || (type === "IP" && (!ip || !port))) {
      alert("Please fill all required fields.");
      return;
    }
    console.log({ name, description, zone, type, ip, port });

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
    <div className="overlay-background">
      <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
        <h2>New Camera</h2>
        <form onSubmit={handleSubmit} className="camera-form">
          <div className="camera-inputs">
            <div className="camera-left">
              <label>
                Name
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <label>
                Description
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </label>
              <label>
                Zone
                <input value={zone} onChange={(e) => setZone(e.target.value)} required />
              </label>
            </div>

            <div className="camera-right">
              <label>
                Type
                <select value={type} onChange={(e) => setType(e.target.value as CameraType)}>
                  <option value="IP">IP</option>
                  <option value="USB">USB</option>
                  <option value="RTSP">RTSP</option>
                </select>
              </label>

              {type === "IP" && (
                <>
                  <label>
                    IP
                    <input value={ip} onChange={(e) => setIp(e.target.value)} required />
                  </label>
                  <label>
                    Port
                    <input value={port} onChange={(e) => setPort(e.target.value)} required />
                  </label>
                </>
              )}

              <div className="camera-preview">Preview</div>
            </div>

          </div>

          <div className="submit-buttons">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="add-btn">
              Add Camera
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
