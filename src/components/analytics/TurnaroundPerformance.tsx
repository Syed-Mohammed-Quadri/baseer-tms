import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  Tooltip,
} from "recharts";
import { useThemeStore } from "@/store/theme-store";
import {
  generateTurnaroundData,
  generateResourceAllocationData,
  type TurnaroundDataPoint,
  type ResourceAllocationData,
} from "@/mockData/analytics/turnaroundData";

const TurnaroundPerformance: React.FC = () => {
  const { theme } = useThemeStore();
  const [turnaroundData, setTurnaroundData] = useState<TurnaroundDataPoint[]>(
    []
  );
  const [resourceAllocationData, setResourceAllocationData] = useState<
    ResourceAllocationData[]
  >([]);

  useEffect(() => {
    // Initial load
    setTurnaroundData(generateTurnaroundData());
    setResourceAllocationData(generateResourceAllocationData());

    // Update every 3 seconds
    const interval = setInterval(() => {
      setTurnaroundData(generateTurnaroundData());
      setResourceAllocationData(generateResourceAllocationData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Theme-aware colors
  const textColor = theme === "light" ? "#666" : "#94a3b8";
  const gridColor = theme === "light" ? "#f0f0f0" : "#334155";
  const areaStroke = theme === "light" ? "#9ca3af" : "#3b82f6";
  const areaFill = theme === "light" ? "#9ca3af" : "#3b82f6";

  return (
    <div className="space-y-8">
      {/* Turnaround Time Performance Chart */}
      <div
        className={`p-6 rounded-lg border transition-colors ${
          theme === "light"
            ? "bg-white border-gray-200"
            : "bg-slate-800 border-slate-700"
        }`}
      >
        <h3
          className={`text-lg font-semibold mb-6 transition-colors ${
            theme === "light" ? "text-gray-900" : "text-slate-100"
          }`}
        >
          Turnaround Time Performance
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={turnaroundData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: textColor }}
              />
              <YAxis
                domain={[0, 220]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: textColor }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === "light" ? "white" : "#1e293b",
                  border:
                    theme === "light"
                      ? "1px solid #e5e7eb"
                      : "1px solid #475569",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  color: theme === "light" ? "black" : "white",
                }}
                labelFormatter={(value) => `Time: ${value}`}
                formatter={(value) => [`${value} min`, "Turnaround Time"]}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={areaStroke}
                strokeWidth={2}
                fill={areaFill}
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Resource Allocation by Type Chart */}
      <div
        className={`p-6 rounded-lg border transition-colors ${
          theme === "light"
            ? "bg-white border-gray-200"
            : "bg-slate-800 border-slate-700"
        }`}
      >
        <h3
          className={`text-lg font-semibold mb-6 transition-colors ${
            theme === "light" ? "text-gray-900" : "text-slate-100"
          }`}
        >
          Resource Allocation by Type
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={resourceAllocationData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: textColor }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: textColor }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === "light" ? "white" : "#1e293b",
                  border:
                    theme === "light"
                      ? "1px solid #e5e7eb"
                      : "1px solid #475569",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  color: theme === "light" ? "black" : "white",
                }}
                formatter={(value, name) => [value, name]}
              />
              <Legend
                wrapperStyle={{
                  paddingTop: "20px",
                  color: textColor,
                }}
                iconType="circle"
              />
              <Bar dataKey="Confirmed" stackId="a" fill="#10b981" />
              <Bar dataKey="Planned" stackId="a" fill="#3b82f6" />
              <Bar dataKey="Delayed" stackId="a" fill="#ef4444" />
              <Bar dataKey="Maintenance" stackId="a" fill="#f97316" />
              <Bar dataKey="Completed" stackId="a" fill="#059669" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default React.memo(TurnaroundPerformance);
