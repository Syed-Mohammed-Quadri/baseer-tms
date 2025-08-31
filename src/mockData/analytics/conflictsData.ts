export interface ConflictAnalysisData {
  name: string;
  value: number;
  color: string;
}

export interface ResolutionMetric {
  name: string;
  incidents: number;
  color: string;
}

export const generateConflictAnalysisData = (): ConflictAnalysisData[] => {
  const baseData = [
    { name: "Schedule Changes", baseValue: 38, color: "#3b82f6" },
    { name: "Maintenance Windows", baseValue: 23, color: "#f59e0b" },
    { name: "Buffer Violations", baseValue: 18, color: "#ef4444" },
    { name: "Resource Conflicts", baseValue: 12, color: "#f97316" },
    { name: "Weather Impact", baseValue: 9, color: "#8b5cf6" },
  ];

  return baseData.map((item) => ({
    name: item.name,
    value: Math.max(
      5,
      Math.min(45, item.baseValue + (Math.random() - 0.5) * 8)
    ),
    color: item.color,
  }));
};

export const generateResolutionMetrics = (): ResolutionMetric[] => {
  const baseMetrics = [
    { name: "Buffer Violations", baseIncidents: 12, color: "#ef4444" },
    { name: "Resource Conflicts", baseIncidents: 8, color: "#f97316" },
    { name: "Maintenance Windows", baseIncidents: 15, color: "#f59e0b" },
    { name: "Schedule Changes", baseIncidents: 25, color: "#3b82f6" },
    { name: "Weather Impact", baseIncidents: 6, color: "#8b5cf6" },
  ];

  return baseMetrics.map((metric) => ({
    name: metric.name,
    incidents: Math.max(
      1,
      metric.baseIncidents + Math.round((Math.random() - 0.5) * 6)
    ),
    color: metric.color,
  }));
};
