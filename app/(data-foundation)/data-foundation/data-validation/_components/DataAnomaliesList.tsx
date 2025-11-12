"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoMdTrendingUp } from "react-icons/io";
import { LiaUserSolid } from "react-icons/lia";
import { LuClock5, LuFilter, LuSearch } from "react-icons/lu";
import { MdCheckCircle } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";

const DataAnomaliesList = () => {
  const [opened, setOpened] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const anomalies = [
    {
      id: 1,
      type: "Scope 2 Emissions",
      description: "Reported Scope 2 emissions are 6x higher than industry benchmark for similar-sized organizations",
      source: "Manual Upload",
      user: "Sarah Chen",
      date: "2024-03-15",
      status: "Pending",
      severity: "high",
      icon: IoMdTrendingUp,
      iconColor: "#EF4444",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      statusBg: "bg-red-100 dark:bg-red-900/40",
      statusText: "text-red-600 dark:text-red-400",
      barColor: "bg-red-500"
    },
    {
      id: 3,
      type: "Water Usage",
      description: "Zero water usage reported for manufacturing facility seems unlikely",
      source: "API Connector",
      user: "Lisa Park",
      date: "2024-03-13",
      status: "Resolved",
      severity: "low",
      icon: MdCheckCircle,
      iconColor: "#10B981",
      bgColor: "bg-green-50 dark:bg-green-900/20",
      statusBg: "bg-green-100 dark:bg-green-900/40",
      statusText: "text-green-600 dark:text-green-400",
      barColor: "bg-green-500"
    }
  ];

  const filteredAnomalies = anomalies.filter(anomaly => {
    const matchesSearch = anomaly.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          anomaly.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          anomaly.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || anomaly.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesType = typeFilter === "all" || anomaly.type.toLowerCase().includes(typeFilter.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleRowClick = (anomaly: any) => {
    setSelectedAnomaly(anomaly);
    setOpened(true);
  };

  return (
    <div className="w-full py-6 min-h-screen">
      <Dialog open={opened} onOpenChange={setOpened}>
        <DialogContent className="sm:max-w-[600px] bg-white dark:bg-[#232323]">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white">
              Anomaly Details
            </DialogTitle>
          </DialogHeader>
          
          <div className="bg-[#07838F1A] dark:bg-[#07838F33] p-2 rounded-lg">
            <h2 className="font-bold text-gray-900 dark:text-white">
              Record Information
            </h2>

            <div className="grid lg:grid-cols-2">
              <h3 className="text-gray-800 dark:text-gray-200">
                Metric: Energy Consumption
              </h3>
              <h3 className="text-gray-800 dark:text-gray-200">Value: Yes</h3>
              <h3 className="text-gray-800 dark:text-gray-200">
                Source: PDF Scraper
              </h3>
              <h3 className="text-gray-800 dark:text-gray-200">
                Confidence: 98%
              </h3>
            </div>
          </div>

          <h3 className="font-bold my-2 text-gray-900 dark:text-white">
            AI Explanation
          </h3>

          <div className="flex bg-[#FFF8E7] dark:bg-[#3a2e1a]">
            <div className="bg-[#FF9500] min-h-4 w-2" />
            <h3 className="p-2 text-gray-900 dark:text-gray-200">
              Value Yes is ambiguous for energy consumption metric - expected numeric
              value with units
            </h3>
          </div>
          
          <h3 className="font-bold my-2 text-gray-900 dark:text-white">
            Suggested Fix
          </h3>
          
          <div className="flex bg-[#E8FEED] dark:bg-[#1d3a2e]">
            <div className="bg-[#34C759] min-h-4 w-2" />
            <h3 className="p-2 text-gray-900 dark:text-gray-200">
              Value Yes is ambiguous for energy consumption metric - expected numeric
              value with units
            </h3>
          </div>
        </DialogContent>
      </Dialog>

      {/* Header with Search and Filters */}
      <div className="mb-6 flex flex-wrap gap-4 items-center">
        <div className="relative flex-1 min-w-[250px]">
          <LuSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-[#232323] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <LuFilter size={18} />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-[#232323] text-gray-700 dark:text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="resolved">Resolved</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-[#232323] text-gray-700 dark:text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="scope">Scope</option>
            <option value="energy">Energy</option>
            <option value="water">Water</option>
          </select>
        </div>
      </div>

      {/* Anomaly Cards */}
      <div className="space-y-4">
        {filteredAnomalies.map((anomaly) => {
          const Icon = anomaly.icon;
          return (
            <div
              key={anomaly.id}
              onClick={() => handleRowClick(anomaly)}
              className="flex items-center bg-white dark:bg-[#232323] rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
            >
              {/* Colored bar */}
              <div className={`w-1 self-stretch ${anomaly.barColor}`} />
              
              {/* Icon */}
              <div className="p-4">
                <div className={`w-10 h-10 rounded-full ${anomaly.bgColor} flex items-center justify-center`}>
                  <Icon color={anomaly.iconColor} size={20} />
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 py-4 pr-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {anomaly.type}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {anomaly.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <TbFileDescription size={14} />
                    {anomaly.source}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <LiaUserSolid size={14} />
                    {anomaly.user}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <LuClock5 size={14} />
                    {anomaly.date}
                  </span>
                </div>
              </div>
              
              {/* Status and Arrow */}
              <div className="flex items-center gap-3 pr-6">
                <span className={`${anomaly.statusBg} ${anomaly.statusText} px-4 py-1.5 rounded-md text-sm font-medium`}>
                  {anomaly.status}
                </span>
                <FaArrowRightLong className="text-gray-400" size={18} />
              </div>
            </div>
          );
        })}

        {filteredAnomalies.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-[#232323] rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">No anomalies found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataAnomaliesList;