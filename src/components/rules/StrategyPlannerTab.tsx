import React, { useState, useEffect } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  AlertCircle,
  Play,
  Settings,
  FileText,
  Shield,
  Minus,
  Zap,
  AlertTriangle,
} from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import {
  generateStrategiesData,
  generateKPIMetrics,
  generatePerformanceAnalysis,
  generateScenarioData,
  generateAIRecommendations,
  Strategy,
  KPIMetric,
  PerformanceAnalysisItem,
  ScenarioData,
  AIRecommendation,
} from "@/mockData/rules/strategyPlannerData";

const StrategyPlannerTab = () => {
  const { theme } = useThemeStore();
  const [activeSubTab, setActiveSubTab] = useState("kpi-dashboard");
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [kpiMetrics, setKpiMetrics] = useState<KPIMetric[]>([]);
  const [performanceAnalysis, setPerformanceAnalysis] = useState<
    PerformanceAnalysisItem[]
  >([]);
  const [scenarioData, setScenarioData] = useState<ScenarioData>({
    trafficLevel: 120,
    utilizationCurrent: 82,
    utilizationProjected: 78,
    costCurrent: 245,
    costProjected: 289,
    averageDelays: 18,
    resourceConflicts: 7,
  });
  const [aiRecommendations, setAiRecommendations] = useState<
    AIRecommendation[]
  >([]);

  // Update data every 5 seconds
  useEffect(() => {
    // Initial load
    setStrategies(generateStrategiesData(theme));
    setKpiMetrics(generateKPIMetrics());
    setPerformanceAnalysis(generatePerformanceAnalysis());
    setScenarioData(generateScenarioData());
    setAiRecommendations(generateAIRecommendations());

    // Set up interval for updates
    const interval = setInterval(() => {
      setStrategies(generateStrategiesData(theme));
      setKpiMetrics(generateKPIMetrics());
      setPerformanceAnalysis(generatePerformanceAnalysis());
      setScenarioData(generateScenarioData());
      setAiRecommendations(generateAIRecommendations());
    }, 3000);

    return () => clearInterval(interval);
  }, [theme]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 95) return "bg-green-500";
    if (percentage >= 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getRecommendationBg = (color: string) => {
    const colorMap = {
      blue: theme === "light" ? "bg-blue-50" : "bg-blue-900/20",
      yellow: theme === "light" ? "bg-yellow-50" : "bg-yellow-900/20",
      green: theme === "light" ? "bg-green-50" : "bg-green-900/20",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const getRecommendationIconBg = (color: string) => {
    const colorMap = {
      blue: theme === "light" ? "bg-blue-100" : "bg-blue-900/30",
      yellow: theme === "light" ? "bg-yellow-100" : "bg-yellow-900/30",
      green: theme === "light" ? "bg-green-100" : "bg-green-900/30",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const getRecommendationIconColor = (color: string) => {
    const colorMap = {
      blue: theme === "light" ? "text-blue-600" : "text-blue-400",
      yellow: theme === "light" ? "text-yellow-600" : "text-yellow-400",
      green: theme === "light" ? "text-green-600" : "text-green-400",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const getRecommendationTextColor = (color: string) => {
    const colorMap = {
      blue: theme === "light" ? "text-blue-700" : "text-blue-300",
      yellow: theme === "light" ? "text-yellow-700" : "text-yellow-300",
      green: theme === "light" ? "text-green-700" : "text-green-300",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const subTabs = [
    { id: "kpi-dashboard", label: "KPI Dashboard" },
    { id: "what-if-analysis", label: "What-If Analysis" },
  ];

  return (
    <div className="space-y-6">
      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {strategies.map((strategy) => (
          <div
            key={strategy.id}
            className={`border rounded-lg p-6 transition-all duration-300 hover:scale-105 transform ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`text-lg font-semibold ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              >
                {strategy.name}
              </h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${strategy.statusColor}`}
              >
                {strategy.status}
              </span>
            </div>
            <p
              className={`text-sm mb-4 ${
                theme === "light" ? "text-gray-600" : "text-slate-400"
              }`}
            >
              {strategy.description}
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span
                  className={`${
                    theme === "light" ? "text-gray-600" : "text-slate-400"
                  }`}
                >
                  Efficiency
                </span>
                <div
                  className={`font-semibold transition-colors ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  {strategy.efficiency}%
                </div>
              </div>
              <div>
                <span
                  className={`${
                    theme === "light" ? "text-gray-600" : "text-slate-400"
                  }`}
                >
                  Cost
                </span>
                <div
                  className={`font-semibold transition-colors ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  ${strategy.cost}k
                </div>
              </div>
              <div>
                <span
                  className={`${
                    theme === "light" ? "text-gray-600" : "text-slate-400"
                  }`}
                >
                  Safety
                </span>
                <div
                  className={`font-semibold transition-colors ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  {strategy.safety}%
                </div>
              </div>
              <div>
                <span
                  className={`${
                    theme === "light" ? "text-gray-600" : "text-slate-400"
                  }`}
                >
                  Satisfaction
                </span>
                <div
                  className={`font-semibold transition-colors ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  {strategy.satisfaction}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sub Tabs */}
      <div
        className={`flex border-b ${
          theme === "light" ? "border-gray-200" : "border-slate-700"
        }`}
      >
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-2 border-b-2 font-medium text-sm transition-colors ${
              activeSubTab === tab.id
                ? theme === "light"
                  ? "border-blue-500 text-blue-600"
                  : "border-blue-400 text-blue-300"
                : theme === "light"
                ? "border-transparent text-gray-600 hover:text-gray-900"
                : "border-transparent text-slate-400 hover:text-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* KPI Dashboard Content */}
      {activeSubTab === "kpi-dashboard" && (
        <div className="space-y-6">
          {/* KPI Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpiMetrics.map((metric) => (
              <div
                key={metric.id}
                className={`border rounded-lg p-6 transition-all duration-300 hover:scale-105 transform ${
                  theme === "light"
                    ? "bg-white border-gray-200"
                    : "bg-slate-800 border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <BarChart3
                      className={`w-5 h-5 mr-2 ${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    />
                    <span
                      className={`text-sm font-medium ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {metric.name}
                    </span>
                  </div>
                  <div className={metric.trendColor}>
                    {getTrendIcon(metric.trend)}
                  </div>
                </div>

                <div className="mb-4">
                  <div
                    className={`text-2xl font-bold transition-all duration-300 ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  >
                    {metric.value}{" "}
                    <span
                      className={`text-sm font-normal ${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      {metric.unit}
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span
                      className={`${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      {metric.targetText}
                    </span>
                    <span
                      className={`font-medium ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {metric.progress}%
                    </span>
                  </div>
                  <div
                    className={`w-full rounded-full h-2 ${
                      theme === "light" ? "bg-gray-200" : "bg-slate-600"
                    }`}
                  >
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(
                        metric.progress
                      )}`}
                      style={{ width: `${Math.min(metric.progress, 100)}%` }}
                    />
                  </div>
                </div>

                <div
                  className={`flex justify-between text-xs ${
                    theme === "light" ? "text-gray-600" : "text-slate-400"
                  }`}
                >
                  <span>Weight: {metric.weight}%</span>
                  <span>{metric.category}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Performance Analysis */}
          <div
            className={`border rounded-lg transition-colors ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div
              className={`p-6 border-b ${
                theme === "light" ? "border-gray-200" : "border-slate-700"
              }`}
            >
              <h3
                className={`text-lg font-semibold ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              >
                Performance Analysis
              </h3>
            </div>
            <div
              className={`divide-y ${
                theme === "light" ? "divide-gray-200" : "divide-slate-700"
              }`}
            >
              {performanceAnalysis.map((item) => (
                <div key={item.id} className="p-6 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div
                        className={`p-2 rounded-lg mr-4 ${
                          theme === "light" ? "bg-blue-50" : "bg-blue-900/30"
                        }`}
                      >
                        <BarChart3
                          className={`w-5 h-5 ${
                            theme === "light"
                              ? "text-blue-600"
                              : "text-blue-400"
                          }`}
                        />
                      </div>
                      <div>
                        <h4
                          className={`text-lg font-semibold ${
                            theme === "light"
                              ? "text-gray-900"
                              : "text-slate-100"
                          }`}
                        >
                          {item.name}
                        </h4>
                        <p
                          className={`text-sm ${
                            theme === "light"
                              ? "text-gray-600"
                              : "text-slate-400"
                          }`}
                        >
                          Current: {item.current} | Target: {item.target}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600 transition-all duration-300">
                          {item.percentage}%
                        </div>
                        <div
                          className={`text-sm ${
                            theme === "light"
                              ? "text-gray-600"
                              : "text-slate-400"
                          }`}
                        >
                          {item.gap}
                        </div>
                      </div>
                      <div
                        className={`w-32 rounded-full h-3 ${
                          theme === "light" ? "bg-gray-200" : "bg-slate-600"
                        }`}
                      >
                        <div
                          className={`h-3 rounded-full transition-all duration-500 ${
                            theme === "light" ? "bg-gray-800" : "bg-slate-300"
                          }`}
                          style={{
                            width: `${Math.min(item.percentage, 100)}%`,
                          }}
                        />
                      </div>
                      {getTrendIcon(item.trend)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div
            className={`border rounded-lg p-6 transition-colors ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                theme === "light" ? "text-gray-900" : "text-slate-100"
              }`}
            >
              Quick Actions
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <Play
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Run Simulation
                </span>
              </button>
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <Target
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Optimize Strategy
                </span>
              </button>
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <FileText
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Generate Report
                </span>
              </button>
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <Shield
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Safety Check
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* What-If Analysis Content */}
      {activeSubTab === "what-if-analysis" && (
        <div className="space-y-6">
          {/* Scenario Configuration */}
          <div
            className={`border rounded-lg p-6 transition-colors ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <h3
              className={`text-lg font-semibold mb-6 ${
                theme === "light" ? "text-gray-900" : "text-slate-100"
              }`}
            >
              Scenario Configuration
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Scenario Type */}
              <div>
                <label
                  className={`block text-sm font-medium mb-3 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Scenario Type
                </label>
                <select
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                    theme === "light"
                      ? "border-gray-200 text-gray-900 bg-white"
                      : "border-slate-600 text-slate-100 bg-slate-700"
                  }`}
                >
                  <option>📈 Traffic Increase</option>
                  <option>📉 Traffic Decrease</option>
                  <option>🌦️ Weather Impact</option>
                  <option>🔧 Maintenance Event</option>
                </select>

                {/* Traffic Level Slider */}
                <div className="mt-6">
                  <label
                    className={`block text-sm font-medium mb-3 ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  >
                    Traffic Level: {scenarioData.trafficLevel}%
                  </label>
                  <div className="relative">
                    <input
                      type="range"
                      min="50"
                      max="200"
                      value={scenarioData.trafficLevel}
                      readOnly
                      className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${
                        theme === "light" ? "bg-gray-200" : "bg-slate-600"
                      }`}
                    />
                    <div
                      className={`flex justify-between text-xs mt-2 ${
                        theme === "light" ? "text-gray-500" : "text-slate-400"
                      }`}
                    >
                      <span>50%</span>
                      <span>Normal (100%)</span>
                      <span>200%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Utilization Rate */}
              <div
                className={`border rounded-lg p-4 transition-colors ${
                  theme === "light" ? "border-gray-200" : "border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4
                    className={`font-medium ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  >
                    Utilization Rate
                  </h4>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium transition-all duration-300 ${
                      scenarioData.utilizationProjected <
                      scenarioData.utilizationCurrent
                        ? theme === "light"
                          ? "bg-green-100 text-green-800"
                          : "bg-green-900/30 text-green-300"
                        : theme === "light"
                        ? "bg-red-100 text-red-800"
                        : "bg-red-900/30 text-red-300"
                    }`}
                  >
                    {scenarioData.utilizationProjected <
                    scenarioData.utilizationCurrent
                      ? "📊"
                      : "⚠️"}
                    {Math.abs(
                      scenarioData.utilizationProjected -
                        scenarioData.utilizationCurrent
                    )}
                    %
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span
                        className={`${
                          theme === "light" ? "text-gray-600" : "text-slate-400"
                        }`}
                      >
                        Current
                      </span>
                      <span
                        className={`font-medium transition-all duration-300 ${
                          theme === "light" ? "text-gray-900" : "text-slate-100"
                        }`}
                      >
                        {scenarioData.utilizationCurrent}%
                      </span>
                    </div>
                    <div
                      className={`w-full rounded-full h-2 ${
                        theme === "light" ? "bg-gray-200" : "bg-slate-600"
                      }`}
                    >
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          theme === "light" ? "bg-gray-800" : "bg-slate-300"
                        }`}
                        style={{ width: `${scenarioData.utilizationCurrent}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span
                        className={`${
                          theme === "light" ? "text-gray-600" : "text-slate-400"
                        }`}
                      >
                        Projected
                      </span>
                      <span
                        className={`font-medium transition-all duration-300 ${
                          scenarioData.utilizationProjected <
                          scenarioData.utilizationCurrent
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {scenarioData.utilizationProjected}%
                      </span>
                    </div>
                    <div
                      className={`w-full rounded-full h-2 ${
                        theme === "light" ? "bg-gray-200" : "bg-slate-600"
                      }`}
                    >
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          scenarioData.utilizationProjected <
                          scenarioData.utilizationCurrent
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                        style={{
                          width: `${scenarioData.utilizationProjected}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operational Cost */}
              <div
                className={`border rounded-lg p-4 transition-colors ${
                  theme === "light" ? "border-gray-200" : "border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4
                    className={`font-medium ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  >
                    Operational Cost
                  </h4>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium transition-all duration-300 ${
                      scenarioData.costProjected < scenarioData.costCurrent
                        ? theme === "light"
                          ? "bg-green-100 text-green-800"
                          : "bg-green-900/30 text-green-300"
                        : theme === "light"
                        ? "bg-red-100 text-red-800"
                        : "bg-red-900/30 text-red-300"
                    }`}
                  >
                    💰 $
                    {Math.abs(
                      scenarioData.costProjected - scenarioData.costCurrent
                    )}
                    k
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span
                      className={`${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Current
                    </span>
                    <span
                      className={`font-medium transition-all duration-300 ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      ${scenarioData.costCurrent}k
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span
                      className={`${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Projected
                    </span>
                    <span
                      className={`font-medium transition-all duration-300 ${
                        scenarioData.costProjected < scenarioData.costCurrent
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      ${scenarioData.costProjected}k
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Average Delays */}
              <div
                className={`border rounded-lg p-4 transition-colors ${
                  theme === "light" ? "border-gray-200" : "border-slate-600"
                }`}
              >
                <h4
                  className={`font-medium mb-3 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Average Delays
                </h4>
                <div className="flex items-end justify-between">
                  <div>
                    <div
                      className={`text-3xl font-bold transition-all duration-300 ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {scenarioData.averageDelays} min
                    </div>
                    <p
                      className={`text-sm ${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Up from 12 min baseline
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium transition-all duration-300 ${
                      scenarioData.averageDelays > 12
                        ? theme === "light"
                          ? "bg-red-100 text-red-800"
                          : "bg-red-900/30 text-red-300"
                        : theme === "light"
                        ? "bg-green-100 text-green-800"
                        : "bg-green-900/30 text-green-300"
                    }`}
                  >
                    +{scenarioData.averageDelays - 12} min
                  </span>
                </div>
              </div>

              {/* Resource Conflicts */}
              <div
                className={`border rounded-lg p-4 transition-colors ${
                  theme === "light" ? "border-gray-200" : "border-slate-600"
                }`}
              >
                <h4
                  className={`font-medium mb-3 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Resource Conflicts
                </h4>
                <div className="flex items-end justify-between">
                  <div>
                    <div
                      className={`text-3xl font-bold transition-all duration-300 ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {scenarioData.resourceConflicts}
                    </div>
                    <p
                      className={`text-sm ${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Up from 3 conflicts baseline
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium transition-all duration-300 ${
                      scenarioData.resourceConflicts > 3
                        ? theme === "light"
                          ? "bg-red-100 text-red-800"
                          : "bg-red-900/30 text-red-300"
                        : theme === "light"
                        ? "bg-green-100 text-green-800"
                        : "bg-green-900/30 text-green-300"
                    }`}
                  >
                    +{scenarioData.resourceConflicts - 3}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div
            className={`border rounded-lg p-6 transition-colors ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div className="flex items-center mb-6">
              <Zap className="w-5 h-5 text-yellow-500 mr-2" />
              <h3
                className={`text-lg font-semibold ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              >
                AI Recommendations
              </h3>
            </div>

            <div className="space-y-4">
              {aiRecommendations.map((recommendation, index) => (
                <div
                  key={recommendation.id}
                  className={`flex items-start p-4 rounded-lg transition-all duration-300 ${getRecommendationBg(
                    recommendation.color
                  )}`}
                >
                  <div
                    className={`p-2 rounded-full mr-4 mt-1 transition-all duration-300 ${getRecommendationIconBg(
                      recommendation.color
                    )}`}
                  >
                    {recommendation.color === "blue" && (
                      <Target
                        className={`w-4 h-4 ${getRecommendationIconColor(
                          recommendation.color
                        )}`}
                      />
                    )}
                    {recommendation.color === "yellow" && (
                      <AlertTriangle
                        className={`w-4 h-4 ${getRecommendationIconColor(
                          recommendation.color
                        )}`}
                      />
                    )}
                    {recommendation.color === "green" && (
                      <TrendingUp
                        className={`w-4 h-4 ${getRecommendationIconColor(
                          recommendation.color
                        )}`}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4
                      className={`font-medium mb-1 transition-all duration-300 ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {recommendation.title}
                    </h4>
                    <p
                      className={`text-sm transition-all duration-300 ${getRecommendationTextColor(
                        recommendation.color
                      )}`}
                    >
                      {recommendation.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div
            className={`border rounded-lg p-6 transition-colors ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                theme === "light" ? "text-gray-900" : "text-slate-100"
              }`}
            >
              Quick Actions
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <Play
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Run Simulation
                </span>
              </button>
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <Target
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Optimize Strategy
                </span>
              </button>
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <FileText
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Generate Report
                </span>
              </button>
              <button
                className={`flex items-center px-4 py-2 border rounded-lg transition-colors ${
                  theme === "light"
                    ? "border-gray-200 hover:bg-gray-50"
                    : "border-slate-600 hover:bg-slate-700"
                }`}
              >
                <Shield
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Safety Check
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategyPlannerTab;
