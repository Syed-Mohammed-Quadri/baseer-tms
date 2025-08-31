export const generateKPIMetrics = () => {
  const baseMetrics = {
    resourceUtilization: 87,
    activeConflicts: 3,
    capacityScore: 92,
    resourceAvailability: 94,
  };

  return {
    resourceUtilization: Math.min(
      100,
      Math.max(70, baseMetrics.resourceUtilization + (Math.random() - 0.5) * 6)
    ),
    activeConflicts: Math.max(
      0,
      Math.min(
        8,
        baseMetrics.activeConflicts + Math.round((Math.random() - 0.5) * 3)
      )
    ),
    capacityScore: Math.min(
      100,
      Math.max(80, baseMetrics.capacityScore + (Math.random() - 0.5) * 8)
    ),
    resourceAvailability: Math.min(
      100,
      Math.max(85, baseMetrics.resourceAvailability + (Math.random() - 0.5) * 5)
    ),
  };
};
