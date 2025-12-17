import { type ReactNode } from "react";

interface SettingFieldProps {
  icon: ReactNode;
  label: string;
  description: string;
  value?: string;
  onChange?: (value: string) => void;
  toggle?: {
    enabled: boolean;
    onToggle: () => void;
  };
}

export default function SettingField({ icon, label, description, value, onChange, toggle }: SettingFieldProps) {
  return (
    <div className="setting-row">
      <div className="setting-icon">{icon}</div>
      <div className="setting-text">
        <label className="setting-label">{label}</label>
        <p className="setting-description">{description}</p>
      </div>
      <div className="setting-control">
        {toggle ? (
          <button
            onClick={toggle.onToggle}
            className={`toggle-button ${toggle.enabled ? "enabled" : ""}`}
          >
            <div className={`toggle-thumb ${toggle.enabled ? "enabled" : ""}`} />
          </button>
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className="setting-input"
          />
        )}
      </div>
    </div>
  );
}
