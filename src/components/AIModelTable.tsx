import { ArrowUpDown } from "lucide-react";
import "../styles/aiTable.css";

export interface AIModel {
  id: number;
  name: string;
  accuracy: string | null;
  lastRun: string;
  tested: boolean;
}

interface AIModelTableProps {
  models: AIModel[];
}

export default function AIModelTable({ models }: AIModelTableProps) {
  return (
    <div className="ai-table-container">
      <table className="ai-table">
        <thead>
          <tr>
            <th>
              <button className="header-btn">
                ID <ArrowUpDown className="header-icon" />
              </button>
            </th>
            <th>
              <button className="header-btn">
                Model Name <ArrowUpDown className="header-icon" />
              </button>
            </th>
            <th>
              <button className="header-btn">
                Accuracy <ArrowUpDown className="header-icon" />
              </button>
            </th>
            <th>Last Run</th>
          </tr>
        </thead>

        <tbody>
          {models.map((model) => (
            <tr key={model.id} className="ai-table-row">
              <td>{model.id}</td>
              <td>{model.name}</td>
              <td>
                {model.tested ? (
                  <span className="badge-tested">{model.accuracy}</span>
                ) : (
                  <span className="badge-untested">Not tested</span>
                )}
              </td>
              <td>{model.lastRun}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="ai-table-footer">
        <span>Showing {models.length} of {models.length} models</span>
        <span>
          Average accuracy:{" "}
          {models.filter((m) => m.tested).length
            ? Math.round(
                models
                  .filter((m) => m.tested)
                  .reduce((sum, m) => sum + Number(m.accuracy?.replace("%","")||0), 0) /
                  models.filter((m) => m.tested).length
              ) + "%"
            : "-"}
        </span>
      </div>
    </div>
  );
}
