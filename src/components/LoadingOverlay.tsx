import { useEffect, useState } from "react";
import "../styles/loadingOverlay.css";
import { Info } from "lucide-react";

type Props = {
  onCancel?: () => void;
  onDone?: () => void;
  timeoutMs?: number; // default 2s
};

export default function LoadingOverlay({
  onCancel,
  onDone,
  timeoutMs=2000,
}: Props) {
  const [state, setState] = useState<"loading" | "success">("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      setState("success");
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [timeoutMs]);

  return (
    <div className="loading-overlay-bg">
      <div className="loading-overlay-card">
        {state === "loading" ? (
          <>
            <h2>Loading...</h2>

            <div className="loading-logs">
              <div className="log-row">
                <span>&gt;&gt; some important log...</span>
                <span>100%</span>
              </div>
              <div className="log-row">
                <span>&gt;&gt; some not important log...</span>
                <span>100%</span>
              </div>
              <div className="log-row">
                <span>&gt;&gt; some loooooong log...</span>
                <span>100%</span>
              </div>
            </div>

            <div className="loading-actions">
              <button className="btn-cancel" onClick={onCancel}>
                Cancel
              </button>
              <button className="btn-primary" disabled>
                Continue
              </button>
            </div>
          </>
        ) : (
          <div className="success-state">
            <div className="success-left">
              <Info size={48}/>
              <h1>Added successfully!</h1>
            </div>

            <div className="success-actions">
              <button className="btn-success" onClick={onDone}>
                OK ✓
              </button>
              <button className="btn-close" onClick={onDone}>
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
