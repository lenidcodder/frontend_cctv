import "../styles/dashboard.css";

const cameraFeeds = [
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/1559aa91b4f31384b0a25633190f06168910a9df?width=1244",
    name: "Camera 1",
    date: "2025-12-17",
  },
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/1559aa91b4f31384b0a25633190f06168910a9df?width=1244",
    name: "Camera 2",
    date: "2025-12-17",
  },
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/1559aa91b4f31384b0a25633190f06168910a9df?width=1244",
    name: "Camera 3",
    date: "2025-12-17",
  },
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/1559aa91b4f31384b0a25633190f06168910a9df?width=1244",
    name: "Camera 4",
    date: "2025-12-17",
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-grid">
        {cameraFeeds.map((camera, index) => (
          <div key={index} className="dashboard-card">
            <img src={camera.src} alt={`dashboard feed ${index + 1}`} />
            <div className="dashboard-label top-left">{camera.name}</div>
            <div className="dashboard-label bottom-right">{camera.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
