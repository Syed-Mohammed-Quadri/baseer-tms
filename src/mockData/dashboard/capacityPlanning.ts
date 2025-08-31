export interface Capacity {
  id: string;
  name: string;
  current: number;
  forecast: number;
  status: "near_capacity" | "optimal" | "monitor";
}

export const generateCapacityPlanning = (): Capacity[] => {
  const capacities = [
    {
      name: "Terminal A Gates",
      baseCurrent: 82,
      baseForecast: 89,
      status: "near_capacity" as const,
    },
    {
      name: "Ground Crew",
      baseCurrent: 89,
      baseForecast: 85,
      status: "optimal" as const,
    },
    {
      name: "GSE Equipment",
      baseCurrent: 88,
      baseForecast: 92,
      status: "monitor" as const,
    },
    {
      name: "Baggage Systems",
      baseCurrent: 75,
      baseForecast: 79,
      status: "optimal" as const,
    },
  ];

  return capacities.map((capacity, index): Capacity => {
    const current = Math.min(
      100,
      Math.max(60, capacity.baseCurrent + (Math.random() - 0.5) * 8)
    );

    const forecast = Math.min(
      100,
      Math.max(65, capacity.baseForecast + (Math.random() - 0.5) * 10)
    );

    // Determine status based on values
    let status: Capacity["status"] = capacity.status;
    if (forecast > 90) status = "near_capacity";
    else if (forecast < 75) status = "optimal";
    else status = "monitor";

    return {
      id: `capacity-${index}`,
      name: capacity.name,
      current: Math.round(current),
      forecast: Math.round(forecast),
      status,
    };
  });
};
