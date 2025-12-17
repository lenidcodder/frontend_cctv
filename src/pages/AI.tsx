import { Cpu, Plus } from "lucide-react";
import SearchBar from "../components/Search";
import Title from "../components/Title";
import AIModelTable, { type AIModel } from "../components/AIModelTable";
import "../styles/ai.css";
import { useOverlay } from "../context/OverlayContext";
import AddAIOverlay from "../components/AddAiOverlay";

export default function AI() {
  const { openOverlay, closeOverlay } = useOverlay();

  const models: AIModel[] = [
    { id: 1, name: "YOLOv8", accuracy: "78%", lastRun: "2025-10-24", tested: true },
    { id: 2, name: "ResNet-50", accuracy: null, lastRun: "-----", tested: false },
  ];

  return (
    <div className="ai-container">
      <Title
        titleLabel="AI Page"
        titleIcon={Cpu}
        buttonLabel="Upload model"
        buttonIcon={Plus}
        onClick={() => openOverlay(<AddAIOverlay onClose={closeOverlay}/>)}
      />
      <SearchBar />
      <AIModelTable models={models} />
    </div>
  );
}
