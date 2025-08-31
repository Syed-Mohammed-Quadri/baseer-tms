"use client";

import { useState, useEffect } from "react";
import {
  Plane,
  Settings,
  CheckCircle,
  Search,
  RefreshCw,
  Eye,
  Map,
  X,
} from "lucide-react";
// import MapView from "@/components/stands/MapView";
import ListView from "@/components/stands/ListView";
import { useThemeStore } from "@/store/theme-store";
import {
  generateGatesData,
  generateAircraftQueue,
  type GateData,
  type AircraftQueueItem,
} from "@/mockData/stands/gatesData";
import MapView from "@/components/stands/MapVIew";

export default function StandsPage() {
  const { theme } = useThemeStore();
  const [gatesData, setGatesData] = useState<GateData[]>([]);
  const [aircraftQueue, setAircraftQueue] = useState<AircraftQueueItem[]>([]);
  const [selectedGate, setSelectedGate] = useState<GateData | null>(null);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Initial load
    const initialGates = generateGatesData();
    setGatesData(initialGates);
    setAircraftQueue(generateAircraftQueue());
    setSelectedGate(initialGates.find((g) => g.id === "S201") || null);

    // Update every 3 seconds
    const interval = setInterval(() => {
      const updatedGates = generateGatesData();
      setGatesData(updatedGates);
      setAircraftQueue(generateAircraftQueue());

      // Update selected gate if it exists
      if (selectedGate) {
        const updatedSelectedGate = updatedGates.find(
          (g) => g.id === selectedGate.id
        );
        setSelectedGate(updatedSelectedGate || null);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [selectedGate?.id]);

  const filteredGates = gatesData.filter((gate) => {
    const matchesStatus =
      filterStatus === "all" || gate.status === filterStatus;
    const matchesSearch =
      gate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gate.aircraft?.flight.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gate.terminal.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "available":
        return "bg-green-500";
      case "occupied":
        return "bg-blue-500";
      case "turnaround":
        return "bg-yellow-500";
      case "maintenance":
        return "bg-purple-500";
      case "conflict":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getCategoryColor = (category: string): string => {
    return category === "Contact Gates"
      ? theme === "light"
        ? "bg-blue-100 border-blue-200"
        : "bg-blue-900/30 border-blue-700"
      : theme === "light"
      ? "bg-green-100 border-green-200"
      : "bg-green-900/30 border-green-700";
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        theme === "light" ? "bg-gray-50" : "bg-slate-900"
      }`}
    >
      {/* Header */}
      <div
        className={`border-b px-6 py-4 transition-colors ${
          theme === "light"
            ? "bg-white border-gray-200"
            : "bg-slate-800 border-slate-700"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div
              className={`w-8 h-8 rounded mr-3 flex items-center justify-center ${
                theme === "light" ? "bg-gray-800" : "bg-slate-700"
              }`}
            >
              <Plane className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1
                className={`text-xl font-semibold transition-colors ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              >
                Apron Operations Center
              </h1>
              <p
                className={`text-sm transition-colors ${
                  theme === "light" ? "text-gray-600" : "text-slate-400"
                }`}
              >
                Gate and stand assignment management for aviation operations
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div
              className={`flex items-center px-3 py-1 rounded text-sm ${
                theme === "light"
                  ? "bg-green-50 text-green-700"
                  : "bg-green-900/30 text-green-300"
              }`}
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              IATA Compliant
            </div>
            <div
              className={`flex items-center px-3 py-1 rounded text-sm ${
                theme === "light"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-blue-900/30 text-blue-300"
              }`}
            >
              <Plane className="w-4 h-4 mr-1" />
              Multi-Airport Ready
            </div>
            <button
              className={`px-3 py-1 rounded text-sm text-white ${
                theme === "light" ? "bg-gray-800" : "bg-slate-700"
              }`}
            >
              Assignment Optimizer
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div
        className={`border-b px-6 py-3 transition-colors ${
          theme === "light"
            ? "bg-white border-gray-200"
            : "bg-slate-800 border-slate-700"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search
                className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                  theme === "light" ? "text-gray-400" : "text-slate-500"
                }`}
              />
              <input
                type="text"
                placeholder="Search flights, aircraft, routes... (try 'SV1903' or 'wide-body gates')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-96 pl-9 pr-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                  theme === "light"
                    ? "border-gray-200 bg-white text-gray-900"
                    : "border-slate-600 bg-slate-700 text-slate-100"
                }`}
              />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative inline-block">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className={`appearance-none border rounded px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                  theme === "light"
                    ? "border-gray-200 bg-white text-gray-900"
                    : "border-slate-600 bg-slate-700 text-slate-100"
                }`}
              >
                <option value="all">All Stands</option>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
              </select>

              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <svg
                  className={`w-4 h-4 ${
                    theme === "light" ? "text-gray-500" : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            <button
              className={`p-2 border rounded transition-colors ${
                theme === "light"
                  ? "border-gray-200 hover:bg-gray-50"
                  : "border-slate-600 hover:bg-slate-700"
              }`}
            >
              <Settings
                className={`w-4 h-4 ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              />
            </button>
            <button
              className={`p-2 border rounded transition-colors ${
                theme === "light"
                  ? "border-gray-200 hover:bg-gray-50"
                  : "border-slate-600 hover:bg-slate-700"
              }`}
            >
              <RefreshCw
                className={`w-4 h-4 ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1">
          {/* Apron & Gate Layout Header */}
          <div
            className={`border-b px-6 py-3 transition-colors ${
              theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Map
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <span
                  className={`font-medium ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Apron & Gate Layout
                </span>
                <span className="ml-2 bg-red-500 w-2 h-2 rounded-full"></span>
                <span
                  className={`ml-1 text-sm ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Live
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode("map")}
                  className={`p-2 rounded transition-colors ${
                    viewMode === "map"
                      ? theme === "light"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-blue-900/30 text-blue-300"
                      : theme === "light"
                      ? "hover:bg-gray-100 text-gray-900"
                      : "hover:bg-slate-700 text-slate-100"
                  }`}
                >
                  <Map className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded transition-colors ${
                    viewMode === "list"
                      ? theme === "light"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-blue-900/30 text-blue-300"
                      : theme === "light"
                      ? "hover:bg-gray-100 text-gray-900"
                      : "hover:bg-slate-700 text-slate-100"
                  }`}
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {viewMode === "map" ? (
            <MapView selectedGate={selectedGate} gatesData={filteredGates} />
          ) : (
            <ListView
              selectedGate={selectedGate}
              setSelectedGate={setSelectedGate}
              gatesData={filteredGates}
            />
          )}
        </div>

        {/* Right Sidebar */}
        <div
          className={`w-80 border-l transition-colors ${
            theme === "light"
              ? "bg-white border-gray-200"
              : "bg-slate-800 border-slate-700"
          }`}
        >
          {/* Aircraft Queue */}
          <div
            className={`p-4 border-b transition-colors ${
              theme === "light" ? "border-gray-200" : "border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium flex items-center">
                <Settings
                  className={`w-4 h-4 mr-2 ${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                />
                <p
                  className={`${
                    theme === "light" ? "text-gray-900" : "text-slate-100"
                  }`}
                >
                  Aircraft Queue
                </p>
              </h3>
              <span
                className={`text-sm ${
                  theme === "light" ? "text-gray-900" : "text-slate-100"
                }`}
              >
                {aircraftQueue.length}
              </span>
            </div>

            <div className="space-y-3">
              {aircraftQueue.map((aircraft) => (
                <div
                  key={aircraft.id}
                  className={`p-3 rounded transition-all duration-300 hover:scale-105 ${
                    theme === "light"
                      ? "bg-gray-50 text-gray-900"
                      : "bg-slate-700 text-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{aircraft.id}</span>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        aircraft.status === "EARLY"
                          ? theme === "light"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-blue-900/30 text-blue-300"
                          : aircraft.status === "DELAYED"
                          ? theme === "light"
                            ? "bg-red-100 text-red-800"
                            : "bg-red-900/30 text-red-300"
                          : theme === "light"
                          ? "bg-green-100 text-green-800"
                          : "bg-green-900/30 text-green-300"
                      }`}
                    >
                      {aircraft.status}
                    </span>
                  </div>
                  <div
                    className={`text-sm mb-1 ${
                      theme === "light" ? "text-gray-700" : "text-slate-300"
                    }`}
                  >
                    {aircraft.aircraft} • {aircraft.size}
                  </div>
                  <div
                    className={`text-sm mb-2 ${
                      theme === "light" ? "text-gray-700" : "text-slate-300"
                    }`}
                  >
                    {aircraft.reg}
                  </div>
                  <div
                    className={`text-sm mb-2 ${
                      theme === "light" ? "text-gray-700" : "text-slate-300"
                    }`}
                  >
                    ⏰ {aircraft.time}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {aircraft.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className={`px-1 py-0.5 text-xs rounded ${
                          theme === "light"
                            ? "bg-gray-200 text-gray-700"
                            : "bg-slate-600 text-slate-300"
                        }`}
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stand Details */}
          {selectedGate && (
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium flex items-center">
                  <Settings
                    className={`w-4 h-4 mr-2 ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  />
                  <p
                    className={`${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  >
                    Stand Details
                  </p>
                </h3>
                <button
                  onClick={() => setSelectedGate(null)}
                  className={`p-1 rounded transition-colors ${
                    theme === "light"
                      ? "hover:bg-gray-100"
                      : "hover:bg-slate-700"
                  }`}
                >
                  <X
                    className={`w-4 h-4 ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-medium ${
                      theme === "light" ? "text-gray-900" : "text-slate-100"
                    }`}
                  >
                    {selectedGate.name}
                  </span>
                  <span
                    className={`px-2 py-1 text-xs rounded font-medium ${
                      selectedGate.status === "available"
                        ? theme === "light"
                          ? "bg-green-100 text-green-800"
                          : "bg-green-900/30 text-green-300"
                        : selectedGate.status === "occupied"
                        ? theme === "light"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-blue-900/30 text-blue-300"
                        : selectedGate.status === "maintenance"
                        ? theme === "light"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-purple-900/30 text-purple-300"
                        : theme === "light"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-yellow-900/30 text-yellow-300"
                    }`}
                  >
                    {selectedGate.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span
                      className={`${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Type:
                    </span>
                    <div
                      className={`font-medium ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {selectedGate.category === "Contact Gates"
                        ? "Contact Gate"
                        : "Remote Stand"}
                    </div>
                  </div>
                  <div>
                    <span
                      className={`${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Category:
                    </span>
                    <div
                      className={`font-medium ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {selectedGate.standType}
                    </div>
                  </div>
                  <div>
                    <span
                      className={`${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Next Available:
                    </span>
                    <div
                      className={`font-medium ${
                        theme === "light" ? "text-gray-900" : "text-slate-100"
                      }`}
                    >
                      {selectedGate.nextAvailable || "Now"}
                    </div>
                  </div>
                </div>

                {selectedGate.aircraft && (
                  <div>
                    <span
                      className={`text-sm ${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Current Aircraft:
                    </span>
                    <div className="mt-1">
                      <div
                        className={`font-medium ${
                          theme === "light" ? "text-gray-900" : "text-slate-100"
                        }`}
                      >
                        {selectedGate.aircraft.flight} (
                        {selectedGate.aircraft.type})
                      </div>
                      <div
                        className={`text-sm ${
                          theme === "light" ? "text-gray-600" : "text-slate-400"
                        }`}
                      >
                        ETD: {selectedGate.aircraft.etd}
                      </div>
                      <div
                        className={`text-sm ${
                          theme === "light" ? "text-gray-600" : "text-slate-400"
                        }`}
                      >
                        Progress: {selectedGate.aircraft.progress}%
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <span
                    className={`text-sm ${
                      theme === "light" ? "text-gray-600" : "text-slate-400"
                    }`}
                  >
                    Capabilities:
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedGate.bridge && (
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          theme === "light"
                            ? "bg-gray-100 text-gray-700"
                            : "bg-slate-600 text-slate-300"
                        }`}
                      >
                        bridge
                      </span>
                    )}
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        theme === "light"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-slate-600 text-slate-300"
                      }`}
                    >
                      gpu
                    </span>
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        theme === "light"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-slate-600 text-slate-300"
                      }`}
                    >
                      pca
                    </span>
                  </div>
                </div>

                {selectedGate.utilization > 0 && (
                  <div>
                    <span
                      className={`text-sm ${
                        theme === "light" ? "text-gray-600" : "text-slate-400"
                      }`}
                    >
                      Utilization:
                    </span>
                    <div className="mt-1">
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-sm ${
                            theme === "light"
                              ? "text-gray-900"
                              : "text-slate-100"
                          }`}
                        >
                          {selectedGate.utilization}%
                        </span>
                      </div>
                      <div
                        className={`w-full rounded-full h-2 ${
                          theme === "light" ? "bg-gray-200" : "bg-slate-600"
                        }`}
                      >
                        <div
                          className={`h-2 rounded-full transition-all duration-1000 ${
                            theme === "light" ? "bg-blue-500" : "bg-blue-400"
                          }`}
                          style={{ width: `${selectedGate.utilization}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
