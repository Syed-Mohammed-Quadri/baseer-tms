import { Conflict } from "@/components/dashboard/ActiveResourceConflicts";

export const generateActiveConflicts = (): Conflict[] => {
  const conflictTypes = [
    { name: "Gate A12", type: "Stand Assignment", severity: "high" as const },
    { name: "Gate B5", type: "Resource Conflict", severity: "medium" as const },
    { name: "Gate C3", type: "Maintenance Window", severity: "low" as const },
    {
      name: "Crew Team 7",
      type: "Schedule Overlap",
      severity: "medium" as const,
    },
    { name: "Crew Team 3", type: "Staffing Issue", severity: "high" as const },
    {
      name: "GSE Unit 23",
      type: "Equipment Conflict",
      severity: "low" as const,
    },
    {
      name: "GSE Unit 15",
      type: "Maintenance Required",
      severity: "medium" as const,
    },
    { name: "Terminal A", type: "Capacity Limit", severity: "high" as const },
  ];

  const statuses: Conflict["status"][] = ["active", "resolving", "resolved"];
  const times = ["14:30", "15:15", "13:45", "16:20", "12:30", "17:05"];

  // Generate 3 random conflicts
  const selectedConflicts = conflictTypes
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(
      (conflict, index): Conflict => ({
        id: `conflict-${Date.now()}-${index}`,
        name: conflict.name,
        type: conflict.type,
        severity: conflict.severity,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        time: times[Math.floor(Math.random() * times.length)],
      })
    );

  return selectedConflicts;
};
