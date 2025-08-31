export interface ResourceData {
  name: string;
  value: number;
  active: number;
}

export const generateResourceUtilizationData = (): ResourceData[] => {
  const resources = [
    { name: "Gates", baseValue: 42, baseActive: 12, variance: 8 },
    { name: "Contact Stands", baseValue: 33, baseActive: 24, variance: 6 },
    { name: "Remote Stands", baseValue: 30, baseActive: 10, variance: 5 },
    { name: "Counters", baseValue: 60, baseActive: 5, variance: 10 },
  ];

  return resources.map((resource) => {
    const value = Math.min(
      100,
      Math.max(
        20,
        resource.baseValue + (Math.random() - 0.5) * resource.variance
      )
    );
    const active = Math.max(
      1,
      resource.baseActive + Math.round((Math.random() - 0.5) * 4)
    );

    return {
      name: resource.name,
      value: Math.round(value),
      active,
    };
  });
};
