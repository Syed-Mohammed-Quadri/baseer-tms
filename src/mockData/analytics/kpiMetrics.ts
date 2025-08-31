export interface KPIMetric {
  resourceUtilization: number;
  assignmentSuccessRate: number;
  avgTurnaroundTime: number;
  activeResources: number;
  resourceUtilizationChange: number;
  assignmentSuccessRateChange: number;
  avgTurnaroundTimeChange: number;
  activeResourcesChange: number;
}

export const generateKPIMetrics = (): KPIMetric => {
  const baseMetrics = {
    resourceUtilization: 41,
    assignmentSuccessRate: 35,
    avgTurnaroundTime: 149,
    activeResources: 51,
  };

  return {
    resourceUtilization: Math.min(
      100,
      Math.max(35, baseMetrics.resourceUtilization + (Math.random() - 0.5) * 8)
    ),
    assignmentSuccessRate: Math.min(
      100,
      Math.max(
        25,
        baseMetrics.assignmentSuccessRate + (Math.random() - 0.5) * 6
      )
    ),
    avgTurnaroundTime: Math.min(
      200,
      Math.max(120, baseMetrics.avgTurnaroundTime + (Math.random() - 0.5) * 20)
    ),
    activeResources: Math.min(
      70,
      Math.max(40, baseMetrics.activeResources + (Math.random() - 0.5) * 8)
    ),
    resourceUtilizationChange: (Math.random() - 0.5) * 6,
    assignmentSuccessRateChange: (Math.random() - 0.5) * 4,
    avgTurnaroundTimeChange: (Math.random() - 0.5) * 10,
    activeResourcesChange: (Math.random() - 0.5) * 6,
  };
};
