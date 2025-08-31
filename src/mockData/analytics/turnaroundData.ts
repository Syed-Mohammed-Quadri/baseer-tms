export interface TurnaroundDataPoint {
  time: string;
  value: number;
}

export interface ResourceAllocationData {
  name: string;
  Confirmed: number;
  Planned: number;
  Delayed: number;
  Maintenance: number;
  Completed: number;
}

export const generateTurnaroundData = (): TurnaroundDataPoint[] => {
  return Array.from({ length: 24 }, (_, hour) => {
    const timeString = `${hour.toString().padStart(2, "0")}:00`;
    const isPeakHour = (hour >= 6 && hour <= 9) || (hour >= 17 && hour <= 21);
    const baseValue = isPeakHour ? 170 : 120;
    const variance = (Math.random() - 0.5) * 40;

    return {
      time: timeString,
      value: Math.max(80, Math.min(220, Math.round(baseValue + variance))),
    };
  });
};

export const generateResourceAllocationData = (): ResourceAllocationData[] => {
  const resourceTypes = [
    {
      name: "Contact Stands",
      baseCompleted: 10,
      baseConfirmed: 6,
      basePlanned: 5,
      baseDelayed: 1,
      baseMaintenance: 1,
    },
    {
      name: "Remote Stands",
      baseCompleted: 4,
      baseConfirmed: 2,
      basePlanned: 3,
      baseDelayed: 1,
      baseMaintenance: 0,
    },
    {
      name: "Gates",
      baseCompleted: 6,
      baseConfirmed: 4,
      basePlanned: 2,
      baseDelayed: 0,
      baseMaintenance: 0,
    },
    {
      name: "Counters",
      baseCompleted: 3,
      baseConfirmed: 1,
      basePlanned: 1,
      baseDelayed: 0,
      baseMaintenance: 0,
    },
  ];

  return resourceTypes.map((resource) => ({
    name: resource.name,
    Completed: Math.max(
      0,
      resource.baseCompleted + Math.round((Math.random() - 0.5) * 4)
    ),
    Confirmed: Math.max(
      0,
      resource.baseConfirmed + Math.round((Math.random() - 0.5) * 3)
    ),
    Planned: Math.max(
      0,
      resource.basePlanned + Math.round((Math.random() - 0.5) * 2)
    ),
    Delayed: Math.max(
      0,
      resource.baseDelayed + Math.round((Math.random() - 0.5) * 2)
    ),
    Maintenance: Math.max(
      0,
      resource.baseMaintenance + Math.round((Math.random() - 0.5) * 1)
    ),
  }));
};
