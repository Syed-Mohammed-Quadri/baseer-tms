import React, { useState, useEffect } from "react";
import { useThemeStore } from "@/store/theme-store";
import { generateActiveConflicts } from "@/mockData/dashboard/activeResourceConflicts";

// Type definitions
export interface Conflict {
  id: string;
  name: string;
  type: string;
  severity: "high" | "medium" | "low";
  status: "active" | "resolving" | "resolved";
  time: string;
}

interface SeverityColors {
  bg: string;
  text: string;
  badge: string;
}

const ActiveResourceConflicts: React.FC = () => {
  const { theme } = useThemeStore();
  const [conflicts, setConflicts] = useState<Conflict[]>([]);

  useEffect(() => {
    // Initial load
    setConflicts(generateActiveConflicts());

    // Update every 5 seconds
    const interval = setInterval(() => {
      setConflicts(generateActiveConflicts());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColors = (
    severity: string,
    status: string
  ): SeverityColors => {
    if (status === "resolved") {
      return {
        bg: theme === "light" ? "bg-green-100" : "bg-green-900/30",
        text: theme === "light" ? "text-green-600" : "text-green-400",
        badge:
          theme === "light"
            ? "bg-green-100 text-green-800"
            : "bg-green-900/30 text-green-300",
      };
    }

    const severityMap: Record<string, SeverityColors> = {
      high: {
        bg: theme === "light" ? "bg-red-100" : "bg-red-900/30",
        text: theme === "light" ? "text-red-600" : "text-red-400",
        badge:
          theme === "light"
            ? "bg-red-100 text-red-800"
            : "bg-red-900/30 text-red-300",
      },
      medium: {
        bg: theme === "light" ? "bg-yellow-100" : "bg-yellow-900/30",
        text: theme === "light" ? "text-yellow-600" : "text-yellow-400",
        badge:
          theme === "light"
            ? "bg-yellow-100 text-yellow-800"
            : "bg-yellow-900/30 text-yellow-300",
      },
      low: {
        bg: theme === "light" ? "bg-blue-100" : "bg-blue-900/30",
        text: theme === "light" ? "text-blue-600" : "text-blue-400",
        badge:
          theme === "light"
            ? "bg-blue-100 text-blue-800"
            : "bg-blue-900/30 text-blue-300",
      },
    };

    return severityMap[severity] || severityMap.low;
  };

  const getStatusIcon = (status: string): React.ReactElement => {
    if (status === "resolved") {
      return (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 13l4 4L19 7"
        />
      );
    }
    return (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
      />
    );
  };

  return (
    <div
      className={`rounded-lg border p-6 transition-colors ${
        theme === "light"
          ? "bg-white border-slate-200"
          : "bg-slate-800 border-slate-700"
      }`}
    >
      <h3
        className={`text-lg font-semibold mb-6 flex items-center transition-colors ${
          theme === "light" ? "text-slate-900" : "text-slate-100"
        }`}
      >
        <svg
          className={`w-5 h-5 mr-2 ${
            theme === "light" ? "text-orange-500" : "text-orange-400"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
        Active Resource Conflicts
      </h3>

      <div className="space-y-4">
        {conflicts.map((conflict: Conflict) => {
          const colors = getSeverityColors(conflict.severity, conflict.status);
          return (
            <div
              key={conflict.id}
              className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 hover:scale-102 ${
                theme === "light" ? "bg-slate-50" : "bg-slate-700"
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-full ${colors.bg}`}>
                  <svg
                    className={`w-4 h-4 ${colors.text}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {getStatusIcon(conflict.status)}
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium transition-colors ${
                      theme === "light" ? "text-slate-900" : "text-slate-100"
                    }`}
                  >
                    {conflict.name}
                  </p>
                  <p
                    className={`text-xs mt-1 transition-colors ${
                      theme === "light" ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    {conflict.type}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.badge}`}
                >
                  {conflict.status.charAt(0).toUpperCase() +
                    conflict.status.slice(1)}
                </span>
                <p
                  className={`text-xs mt-1 transition-colors ${
                    theme === "light" ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  {conflict.severity.charAt(0).toUpperCase() +
                    conflict.severity.slice(1)}{" "}
                  • {conflict.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActiveResourceConflicts;
