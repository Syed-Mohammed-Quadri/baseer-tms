import React, { useState, useEffect } from "react";
import { useThemeStore } from "@/store/theme-store";
import {
  generateCapacityPlanning,
  type Capacity,
} from "@/mockData/dashboard/capacityPlanning";

interface StatusConfig {
  label: string;
  className: string;
  forecastColor: string;
  forecastTextColor: string;
}

const CapacityPlanning: React.FC = () => {
  const { theme } = useThemeStore();
  const [capacities, setCapacities] = useState<Capacity[]>([]);

  useEffect(() => {
    // Initial load
    setCapacities(generateCapacityPlanning());

    // Update every 5 seconds
    const interval = setInterval(() => {
      setCapacities(generateCapacityPlanning());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = (status: Capacity["status"]): StatusConfig => {
    const statusMap: Record<Capacity["status"], StatusConfig> = {
      near_capacity: {
        label: "Near Capacity",
        className:
          theme === "light"
            ? "bg-red-100 text-red-800"
            : "bg-red-900/30 text-red-300",
        forecastColor: theme === "light" ? "bg-red-500" : "bg-red-400",
        forecastTextColor: theme === "light" ? "text-red-600" : "text-red-400",
      },
      optimal: {
        label: "Optimal",
        className:
          theme === "light"
            ? "bg-green-100 text-green-800"
            : "bg-green-900/30 text-green-300",
        forecastColor: theme === "light" ? "bg-green-500" : "bg-green-400",
        forecastTextColor:
          theme === "light" ? "text-green-600" : "text-green-400",
      },
      monitor: {
        label: "Monitor",
        className:
          theme === "light"
            ? "bg-blue-100 text-blue-800"
            : "bg-blue-900/30 text-blue-300",
        forecastColor: theme === "light" ? "bg-orange-500" : "bg-orange-400",
        forecastTextColor:
          theme === "light" ? "text-orange-600" : "text-orange-400",
      },
    };

    return statusMap[status];
  };

  return (
    <div
      className={`mt-8 rounded-lg border p-6 transition-colors ${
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
            theme === "light" ? "text-slate-600" : "text-slate-400"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
        Capacity Planning & Forecast
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {capacities.map((capacity: Capacity) => {
          const statusConfig = getStatusConfig(capacity.status);

          return (
            <div
              key={capacity.id}
              className={`rounded-lg p-4 transition-all duration-300 hover:scale-105 ${
                theme === "light" ? "bg-slate-50" : "bg-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h4
                  className={`text-sm font-medium transition-colors ${
                    theme === "light" ? "text-slate-900" : "text-slate-100"
                  }`}
                >
                  {capacity.name}
                </h4>
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig.className}`}
                >
                  {statusConfig.label}
                </span>
              </div>

              <div className="space-y-3">
                {/* Current */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xs transition-colors ${
                        theme === "light" ? "text-slate-600" : "text-slate-400"
                      }`}
                    >
                      Current
                    </span>
                    <span
                      className={`text-sm font-semibold transition-colors ${
                        theme === "light" ? "text-slate-900" : "text-slate-100"
                      }`}
                    >
                      {capacity.current}%
                    </span>
                  </div>
                  <div
                    className={`w-full rounded-full h-2 transition-colors ${
                      theme === "light" ? "bg-slate-200" : "bg-slate-600"
                    }`}
                  >
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                        theme === "light" ? "bg-slate-800" : "bg-slate-300"
                      }`}
                      style={{ width: `${capacity.current}%` }}
                    ></div>
                  </div>
                </div>

                {/* Forecast */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xs transition-colors ${
                        theme === "light" ? "text-slate-600" : "text-slate-400"
                      }`}
                    >
                      Forecast
                    </span>
                    <span
                      className={`text-sm font-semibold transition-colors ${statusConfig.forecastTextColor}`}
                    >
                      {capacity.forecast}%
                    </span>
                  </div>
                  <div
                    className={`w-full rounded-full h-2 transition-colors ${
                      theme === "light" ? "bg-slate-200" : "bg-slate-600"
                    }`}
                  >
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ease-out ${statusConfig.forecastColor}`}
                      style={{ width: `${capacity.forecast}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CapacityPlanning;
