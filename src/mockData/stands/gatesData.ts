export interface Aircraft {
  flight: string;
  type: string;
  registration: string;
  passengers: number;
  eta?: string;
  etd?: string;
  progress: number;
}

export interface GateData {
  id: string;
  name: string;
  terminal: string;
  status: "available" | "occupied" | "turnaround" | "maintenance" | "conflict";
  capacity: number;
  aircraft?: Aircraft;
  nextAvailable?: string;
  utilization: number;
  position: { x: number; y: number };
  category: "Contact Gates" | "Remote Stands";
  standType: "Narrow-body" | "Wide-body";
  bridge?: boolean;
}

export interface AircraftQueueItem {
  id: string;
  aircraft: string;
  size: string;
  reg: string;
  time: string;
  status: "EARLY" | "DELAYED" | "ONTIME";
  capabilities: string[];
}

const baseGatesData: Omit<GateData, "status" | "utilization" | "aircraft">[] = [
  // Contact Gates (A1-A8)
  {
    id: "A1",
    name: "A1",
    terminal: "A",
    capacity: 180,
    position: { x: 70, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A2",
    name: "A2",
    terminal: "A",
    capacity: 180,
    position: { x: 140, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A3",
    name: "A3",
    terminal: "A",
    capacity: 180,
    position: { x: 210, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A4",
    name: "A4",
    terminal: "A",
    capacity: 180,
    position: { x: 280, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A5",
    name: "A5",
    terminal: "A",
    capacity: 180,
    position: { x: 350, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A6",
    name: "A6",
    terminal: "A",
    capacity: 180,
    position: { x: 420, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A7",
    name: "A7",
    terminal: "A",
    capacity: 180,
    position: { x: 490, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "A8",
    name: "A8",
    terminal: "A",
    capacity: 180,
    position: { x: 560, y: 180 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },

  // Remote Stands (B1-B12)
  {
    id: "B1",
    name: "B1",
    terminal: "B",
    capacity: 180,
    position: { x: 70, y: 280 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B2",
    name: "B2",
    terminal: "B",
    capacity: 180,
    position: { x: 140, y: 280 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B3",
    name: "B3",
    terminal: "B",
    capacity: 180,
    position: { x: 210, y: 280 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B4",
    name: "B4",
    terminal: "B",
    capacity: 180,
    position: { x: 280, y: 280 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B5",
    name: "B5",
    terminal: "B",
    capacity: 180,
    position: { x: 350, y: 280 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B6",
    name: "B6",
    terminal: "B",
    capacity: 180,
    position: { x: 420, y: 280 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B7",
    name: "B7",
    terminal: "B",
    capacity: 180,
    position: { x: 70, y: 320 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B8",
    name: "B8",
    terminal: "B",
    capacity: 180,
    position: { x: 140, y: 320 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B9",
    name: "B9",
    terminal: "B",
    capacity: 180,
    position: { x: 210, y: 320 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B10",
    name: "B10",
    terminal: "B",
    capacity: 180,
    position: { x: 280, y: 320 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B11",
    name: "B11",
    terminal: "B",
    capacity: 180,
    position: { x: 350, y: 320 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "B12",
    name: "B12",
    terminal: "B",
    capacity: 180,
    position: { x: 420, y: 320 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },

  // Gates (G101-G103)
  {
    id: "G101",
    name: "G101",
    terminal: "G",
    capacity: 180,
    position: { x: 100, y: 450 },
    category: "Contact Gates",
    standType: "Narrow-body",
    bridge: true,
  },
  {
    id: "G102",
    name: "G102",
    terminal: "G",
    capacity: 300,
    position: { x: 200, y: 450 },
    category: "Contact Gates",
    standType: "Wide-body",
    bridge: true,
  },
  {
    id: "G103",
    name: "G103",
    terminal: "G",
    capacity: 300,
    position: { x: 300, y: 450 },
    category: "Contact Gates",
    standType: "Wide-body",
    bridge: true,
  },

  // Remote Stands (S201, S202)
  {
    id: "S201",
    name: "S201",
    terminal: "S",
    capacity: 180,
    position: { x: 100, y: 520 },
    category: "Remote Stands",
    standType: "Narrow-body",
  },
  {
    id: "S202",
    name: "S202",
    terminal: "S",
    capacity: 300,
    position: { x: 200, y: 520 },
    category: "Remote Stands",
    standType: "Wide-body",
  },
];

const aircraftTypes = [
  {
    flight: "SV1903",
    type: "A320",
    registration: "HZ-ASA",
    passengers: 180,
    etd: "14:25",
    progress: 65,
  },
  {
    flight: "LH441",
    type: "A330",
    registration: "D-AIUE",
    passengers: 250,
    etd: "14:30",
    progress: 75,
  },
  {
    flight: "BA123",
    type: "B777",
    registration: "G-YMMA",
    passengers: 300,
    etd: "16:15",
    progress: 45,
  },
  {
    flight: "EK205",
    type: "A380",
    registration: "A6-EUA",
    passengers: 500,
    etd: "18:30",
    progress: 30,
  },
  {
    flight: "QR456",
    type: "B787",
    registration: "A7-BCB",
    passengers: 280,
    etd: "19:45",
    progress: 90,
  },
];

export const generateGatesData = (): GateData[] => {
  return baseGatesData.map((baseGate) => {
    const random = Math.random();
    let status: GateData["status"] = "available";
    let utilization = 0;
    let aircraft: Aircraft | undefined;

    // Status distribution: 60% available, 25% occupied, 10% maintenance, 5% turnaround
    if (random < 0.25) {
      status = "occupied";
      utilization = Math.round(70 + Math.random() * 25); // 70-95%
      aircraft =
        aircraftTypes[Math.floor(Math.random() * aircraftTypes.length)];
    } else if (random < 0.35) {
      status = "maintenance";
      utilization = 0;
    } else if (random < 0.4) {
      status = "turnaround";
      utilization = Math.round(40 + Math.random() * 30); // 40-70%
      aircraft =
        aircraftTypes[Math.floor(Math.random() * aircraftTypes.length)];
    } else {
      status = "available";
      utilization = 0;
    }

    return {
      ...baseGate,
      status,
      utilization,
      aircraft,
      nextAvailable: status !== "available" ? "Tomorrow" : undefined,
    };
  });
};

export const generateAircraftQueue = (): AircraftQueueItem[] => {
  const queueItems: Omit<AircraftQueueItem, "status">[] = [
    {
      id: "SV1903",
      aircraft: "A320",
      size: "Size C",
      reg: "LHR-DXB",
      time: "14:25",
      capabilities: ["bridge", "gpu", "pca"],
    },
    {
      id: "XY1521",
      aircraft: "B777-300ER",
      size: "Size E",
      reg: "DXB-JFK",
      time: "16:15",
      capabilities: ["bridge", "gpu", "pca", "wide-body"],
    },
    {
      id: "F38901",
      aircraft: "A330-300",
      size: "Size D",
      reg: "DXB-DUB",
      time: "18:30",
      capabilities: ["bridge", "gpu", "pca"],
    },
    {
      id: "BA456",
      aircraft: "A380",
      size: "Size F",
      reg: "LHR-SYD",
      time: "20:45",
      capabilities: ["bridge", "gpu", "pca", "wide-body"],
    },
    {
      id: "EK789",
      aircraft: "B787",
      size: "Size E",
      reg: "DXB-BOM",
      time: "22:30",
      capabilities: ["bridge", "gpu", "pca"],
    },
  ];

  const statuses: AircraftQueueItem["status"][] = [
    "EARLY",
    "ONTIME",
    "DELAYED",
  ];

  return queueItems.slice(0, 3 + Math.floor(Math.random() * 3)).map((item) => ({
    ...item,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    time: `${Math.floor(Math.random() * 8) + 14}:${Math.floor(
      Math.random() * 60
    )
      .toString()
      .padStart(2, "0")}`,
  }));
};
