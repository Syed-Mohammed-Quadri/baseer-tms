// mockData/rules/strategyPlannerData.ts

export interface Strategy {
  id: string;
  name: string;
  description: string;
  status: "active" | "draft" | "testing";
  statusColor: string;
  efficiency: number;
  cost: number;
  safety: number;
  satisfaction: number;
}

export interface KPIMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  target: number;
  targetText: string;
  progress: number;
  weight: number;
  category: string;
  trend: "up" | "down" | "neutral";
  trendColor: string;
}

export interface PerformanceAnalysisItem {
  id: string;
  name: string;
  current: string | number;
  target: string | number;
  percentage: number;
  gap: string;
  trend: "up" | "down" | "neutral";
}

export interface ScenarioData {
  trafficLevel: number;
  utilizationCurrent: number;
  utilizationProjected: number;
  costCurrent: number;
  costProjected: number;
  averageDelays: number;
  resourceConflicts: number;
}

export interface AIRecommendation {
  id: string;
  type: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  color: "blue" | "yellow" | "green";
}

// Generate dynamic strategies data
export const generateStrategiesData = (theme: string): Strategy[] => {
  const strategies = [
    {
      id: "current",
      name: "Current Strategy",
      description: "Existing allocation rules and priorities",
      status: "active" as const,
      efficiency: 87 + Math.floor(Math.random() * 6) - 3, // 84-90
      cost: 245 + Math.floor(Math.random() * 20) - 10, // 235-255
      safety: 94 + Math.floor(Math.random() * 4) - 2, // 92-96
      satisfaction: 89 + Math.floor(Math.random() * 6) - 3, // 86-92
    },
    {
      id: "ai-optimized",
      name: "AI Optimized",
      description: "Machine learning enhanced allocation",
      status: "draft" as const,
      efficiency: 94 + Math.floor(Math.random() * 4) - 2, // 92-96
      cost: 189 + Math.floor(Math.random() * 16) - 8, // 181-197
      safety: 96 + Math.floor(Math.random() * 3) - 1, // 95-98
      satisfaction: 93 + Math.floor(Math.random() * 4) - 2, // 91-95
    },
    {
      id: "peak-season",
      name: "Peak Season",
      description: "High traffic period optimization",
      status: "testing" as const,
      efficiency: 91 + Math.floor(Math.random() * 4) - 2, // 89-93
      cost: 267 + Math.floor(Math.random() * 20) - 10, // 257-277
      safety: 92 + Math.floor(Math.random() * 4) - 2, // 90-94
      satisfaction: 85 + Math.floor(Math.random() * 6) - 3, // 82-88
    },
  ];

  // Add theme-based status colors
  return strategies.map((strategy) => ({
    ...strategy,
    statusColor: getStatusColor(strategy.status, theme),
  }));
};

// Generate dynamic KPI metrics
export const generateKPIMetrics = (): KPIMetric[] => {
  const gateUtilization = 87 + Math.floor(Math.random() * 6) - 3; // 84-90
  const averageDelay = 12.3 + (Math.random() * 2 - 1); // 11.3-13.3
  const operationalCost = 245 + Math.floor(Math.random() * 20) - 10; // 235-255
  const safetyScore = 94 + Math.floor(Math.random() * 4) - 2; // 92-96

  return [
    {
      id: "gate-utilization",
      name: "Gate Utilization",
      value: gateUtilization,
      unit: "%",
      target: 90,
      targetText: "Target: 90%",
      progress: Math.round((gateUtilization / 90) * 100),
      weight: 25,
      category: "Efficiency",
      trend:
        gateUtilization > 87 ? "up" : gateUtilization < 85 ? "down" : "neutral",
      trendColor:
        gateUtilization > 87
          ? "text-green-500"
          : gateUtilization < 85
          ? "text-red-500"
          : "text-gray-500",
    },
    {
      id: "average-delay",
      name: "Average Delay",
      value: Math.round(averageDelay * 10) / 10,
      unit: "min",
      target: 10,
      targetText: "Target: 10min",
      progress:
        averageDelay <= 10
          ? 100
          : Math.max(80, Math.round((10 / averageDelay) * 100)),
      weight: 30,
      category: "Efficiency",
      trend: averageDelay < 12 ? "up" : averageDelay > 13 ? "down" : "neutral",
      trendColor:
        averageDelay < 12
          ? "text-green-500"
          : averageDelay > 13
          ? "text-red-500"
          : "text-gray-500",
    },
    {
      id: "operational-cost",
      name: "Operational Cost",
      value: operationalCost,
      unit: "k$",
      target: 200,
      targetText: "Target: 200k$",
      progress: Math.max(60, Math.round((200 / operationalCost) * 100)),
      weight: 20,
      category: "Cost",
      trend:
        operationalCost < 240
          ? "up"
          : operationalCost > 250
          ? "down"
          : "neutral",
      trendColor:
        operationalCost < 240
          ? "text-green-500"
          : operationalCost > 250
          ? "text-red-500"
          : "text-gray-500",
    },
    {
      id: "safety-score",
      name: "Safety Score",
      value: safetyScore,
      unit: "%",
      target: 95,
      targetText: "Target: 95%",
      progress: Math.round((safetyScore / 95) * 100),
      weight: 25,
      category: "Safety",
      trend: safetyScore > 94 ? "up" : safetyScore < 92 ? "down" : "neutral",
      trendColor:
        safetyScore > 94
          ? "text-green-500"
          : safetyScore < 92
          ? "text-red-500"
          : "text-gray-500",
    },
  ];
};

// Generate dynamic performance analysis
export const generatePerformanceAnalysis = (): PerformanceAnalysisItem[] => {
  const gateUtilization = 87 + Math.floor(Math.random() * 6) - 3;
  const averageDelay = 12.3 + (Math.random() * 2 - 1);
  const operationalCost = 245 + Math.floor(Math.random() * 20) - 10;
  const safetyScore = 94 + Math.floor(Math.random() * 4) - 2;

  return [
    {
      id: "gate-utilization",
      name: "Gate Utilization",
      current: gateUtilization,
      target: 90,
      percentage: Math.round((gateUtilization / 90) * 100),
      gap:
        gateUtilization >= 90
          ? "Target met"
          : `${(90 - gateUtilization).toFixed(1)} % gap`,
      trend:
        gateUtilization > 87 ? "up" : gateUtilization < 85 ? "down" : "neutral",
    },
    {
      id: "average-delay",
      name: "Average Delay",
      current: `${averageDelay.toFixed(1)}min`,
      target: "10min",
      percentage:
        averageDelay <= 10
          ? 100
          : Math.max(80, Math.round((10 / averageDelay) * 100)),
      gap:
        averageDelay <= 10
          ? "Target met"
          : `${(averageDelay - 10).toFixed(1)} min gap`,
      trend: averageDelay < 12 ? "up" : averageDelay > 13 ? "down" : "neutral",
    },
    {
      id: "operational-cost",
      name: "Operational Cost",
      current: `${operationalCost}k$`,
      target: "200k$",
      percentage: Math.max(60, Math.round((200 / operationalCost) * 100)),
      gap:
        operationalCost <= 200
          ? "Target met"
          : `${operationalCost - 200}.0 k$ gap`,
      trend:
        operationalCost < 240
          ? "up"
          : operationalCost > 250
          ? "down"
          : "neutral",
    },
    {
      id: "safety-score",
      name: "Safety Score",
      current: safetyScore,
      target: 95,
      percentage: Math.round((safetyScore / 95) * 100),
      gap:
        safetyScore >= 95
          ? "Target met"
          : `${(95 - safetyScore).toFixed(1)} % gap`,
      trend: safetyScore > 94 ? "up" : safetyScore < 92 ? "down" : "neutral",
    },
  ];
};

// Generate dynamic scenario data
export const generateScenarioData = (): ScenarioData => {
  const trafficLevel = 120 + Math.floor(Math.random() * 20) - 10; // 110-130
  const utilizationCurrent = 82 + Math.floor(Math.random() * 8) - 4; // 78-86
  const utilizationProjected = Math.max(
    60,
    utilizationCurrent - Math.floor(Math.random() * 8)
  ); // Lower than current
  const costCurrent = 245 + Math.floor(Math.random() * 20) - 10;
  const costProjected = costCurrent + Math.floor(Math.random() * 60) - 20; // Can be higher or lower

  return {
    trafficLevel,
    utilizationCurrent,
    utilizationProjected,
    costCurrent,
    costProjected,
    averageDelays: 18 + Math.floor(Math.random() * 8) - 4, // 14-22
    resourceConflicts: 7 + Math.floor(Math.random() * 6) - 3, // 4-10
  };
};

// Generate dynamic AI recommendations
export const generateAIRecommendations = (): AIRecommendation[] => {
  const recommendations = [
    {
      id: "remote-stand-usage",
      type: "efficiency",
      title: "Increase Remote Stand Usage",
      description: `Allocate ${
        15 + Math.floor(Math.random() * 10)
      }% more narrow-body flights to remote stands to reduce gate congestion`,
      priority: "high" as const,
      color: "blue" as const,
    },
    {
      id: "turnaround-buffer",
      type: "timing",
      title: "Adjust Turnaround Buffer",
      description: `Increase turnaround buffer time by ${
        3 + Math.floor(Math.random() * 4)
      } minutes during high traffic periods`,
      priority: "medium" as const,
      color: "yellow" as const,
    },
    {
      id: "maintenance-windows",
      type: "scheduling",
      title: "Optimize Maintenance Windows",
      description:
        "Schedule maintenance during 02:00-05:00 to minimize impact on operations",
      priority: "low" as const,
      color: "green" as const,
    },
  ];

  // Randomly shuffle and return 2-3 recommendations
  const shuffled = recommendations.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2 + Math.floor(Math.random() * 2));
};

// Helper function to get status color based on theme
function getStatusColor(status: string, theme: string): string {
  const colors = {
    active:
      theme === "light"
        ? "bg-green-100 text-green-800"
        : "bg-green-900/30 text-green-300",
    draft:
      theme === "light"
        ? "bg-yellow-100 text-yellow-800"
        : "bg-yellow-900/30 text-yellow-300",
    testing:
      theme === "light"
        ? "bg-blue-100 text-blue-800"
        : "bg-blue-900/30 text-blue-300",
  };

  return colors[status as keyof typeof colors] || colors.draft;
}
