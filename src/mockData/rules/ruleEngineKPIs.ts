// mockData/rules/simpleKPIs.ts

export interface SimpleKPI {
  activeRules: number;
  strategies: number;
  efficiency: string;
  pending: number;
}

// Generate dynamic KPI values
export const generateSimpleKPIs = (): SimpleKPI => {
  return {
    activeRules: 12 + Math.floor(Math.random() * 6) - 3, // 9-15
    strategies: 3 + Math.floor(Math.random() * 3) - 1, // 2-4
    efficiency: (94.7 + (Math.random() * 1.6 - 0.8)).toFixed(1), // 93.9-95.5
    pending: 5 + Math.floor(Math.random() * 8) - 4,
  };
};

// export const generateKPIData = () => {
//   return {
//     activeRules: 12 + Math.floor(Math.random() * 6) - 3, // 9-15
//     strategies: 3 + Math.floor(Math.random() * 3) - 1,   // 2-4
//     efficiency: (94.7 + (Math.random() * 1.6 - 0.8)).toFixed(1), // 93.9-95.5
//     pending: 5 + Math.floor(Math.random() * 8) - 4,     // 1-9
//   };
// };
