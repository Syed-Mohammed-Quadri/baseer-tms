export interface Resource {
  id: string;
  name: string;
  utilization: number;
  current: number;
  total: number;
  hasConflict: boolean;
}

export const generateResourceUtilization = (): Resource[] => {
  const resources = [
    {
      name: "Gates & Stands",
      baseUtilization: 85,
      variance: 10,
      hasConflict: Math.random() > 0.7,
    },
    {
      name: "Ground Crew",
      baseUtilization: 88,
      variance: 8,
      hasConflict: Math.random() > 0.8,
    },
    {
      name: "GSE Units",
      baseUtilization: 90,
      variance: 6,
      hasConflict: Math.random() > 0.6,
    },
    {
      name: "Maintenance Bays",
      baseUtilization: 72,
      variance: 12,
      hasConflict: false,
    },
  ];

  return resources.map((resource, index): Resource => {
    const utilization = Math.min(
      100,
      Math.max(
        50,
        resource.baseUtilization + (Math.random() - 0.5) * resource.variance
      )
    );

    // Generate realistic current/total counts based on utilization
    const totalCounts = [42, 156, 87, 8];
    const total = totalCounts[index];
    const current = Math.round((utilization / 100) * total);

    return {
      id: `resource-${index}`,
      name: resource.name,
      utilization: Math.round(utilization),
      current,
      total,
      hasConflict: resource.hasConflict,
    };
  });
};
