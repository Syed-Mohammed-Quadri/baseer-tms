"use client";

import { useState, useEffect } from "react";
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Plane,
  Gauge,
} from "lucide-react";
import ActiveResourceConflicts from "@/components/dashboard/ActiveResourceConflicts";
import ResourceUtilization from "@/components/dashboard/ResourceUtilization";
import CapacityPlanning from "@/components/dashboard/CapacityPlanning";
import { useThemeStore } from "@/store/theme-store";
import { generateKPIMetrics } from "@/mockData/dashboard/kpiMetrics";

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState("today");
  const [kpiData, setKpiData] = useState({
    resourceUtilization: 87,
    activeConflicts: 3,
    capacityScore: 92,
    resourceAvailability: 94,
  });
  const { theme } = useThemeStore();

  // Update KPI data every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setKpiData(generateKPIMetrics());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const kpis = [
    {
      label: "Resource Utilization",
      value: `${Math.round(kpiData.resourceUtilization)}%`,
      change: null,
      changeType: null,
      description: "Optimal efficiency",
      icon: Gauge,
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      label: "Active Conflicts",
      value: `${kpiData.activeConflicts}`,
      change: null,
      changeType: null,
      description: "2 resolved today",
      icon: AlertTriangle,
      iconColor: "text-red-600 dark:text-red-400",
    },
    {
      label: "Capacity Score",
      value: `${Math.round(kpiData.capacityScore)}%`,
      change: null,
      changeType: null,
      description: "Above target",
      icon: TrendingUp,
      iconColor: "text-green-600 dark:text-green-400",
    },
    {
      label: "Resource Availability",
      value: `${Math.round(kpiData.resourceAvailability)}%`,
      change: null,
      changeType: null,
      description: `${Math.round(
        (kpiData.resourceAvailability / 100) * 166
      )} of 166 active`,
      icon: CheckCircle,
      iconColor: "text-blue-600 dark:text-blue-400",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 transition-colors">
              Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1 transition-colors">
              Real-time resource optimization and capacity management
            </p>
          </div>
          <div className="relative">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className={`appearance-none border rounded-lg pl-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                theme === "light"
                  ? "border-slate-200 bg-white text-slate-900"
                  : "border-slate-600 bg-slate-700 text-slate-100"
              }`}
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="custom">Custom</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex justify-between transition-colors transform hover:scale-105 transition-transform duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wide transition-colors">
                    {kpi.label}
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2 transition-colors">
                    {kpi.value}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 transition-colors">
                    {kpi.description}
                  </p>
                </div>
              </div>

              <div>
                {kpi.icon && (
                  <div className="mt-4">
                    <kpi.icon
                      className={`w-8 h-8 ${kpi.iconColor} transition-colors`}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ActiveResourceConflicts />
          <ResourceUtilization />
        </div>

        {/* Capacity Planning & Forecast */}
        <CapacityPlanning />
      </div>
    </div>
  );
}
