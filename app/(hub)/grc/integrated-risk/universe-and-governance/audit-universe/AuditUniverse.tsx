"use client";

import { useMemo, useState } from "react";
import { AuditUniverseFilters } from "./_components/AuditUniverseFilters";
import { AuditUniverseHeader } from "./_components/AuditUniverseHeader";
import { AuditUniversePagination } from "./_components/AuditUniversePagination";
import { AuditUniverseStats } from "./_components/AuditUniverseStats";
import { AuditUniverseTable } from "./_components/AuditUniverseTable";
import { mockAuditData } from "./_components/mockData";

export default function AuditUniverse() {
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [riskLevelFilter, setRiskLevelFilter] = useState("all");
  const [coverageStatusFilter, setCoverageStatusFilter] = useState("all");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Fixed at 10 items per page

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    return mockAuditData.filter((item) => {
      // Search filter
      const matchesSearch = searchQuery === "" ||
        item.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.process.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.businessUnit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase());

      // Risk level filter
      const matchesRiskLevel = riskLevelFilter === "all" || item.riskLevel === riskLevelFilter;

      // Coverage status filter
      const matchesCoverageStatus = coverageStatusFilter === "all" || item.coverageStatus === coverageStatusFilter;

      return matchesSearch && matchesRiskLevel && matchesCoverageStatus;
    });
  }, [searchQuery, riskLevelFilter, coverageStatusFilter]);

  // Calculate pagination based on filtered data
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Reset to first page when filters change
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleRiskLevelChange = (value: string) => {
    setRiskLevelFilter(value);
    setCurrentPage(1);
  };

  const handleCoverageStatusChange = (value: string) => {
    setCoverageStatusFilter(value);
    setCurrentPage(1);
  };

  const handleExport = () => {
    console.log("Export data:", filteredData);
  };

  const handleAddEntity = () => {
    console.log("Add new entity");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <AuditUniverseHeader />

      {/* Filters Bar */}
      <AuditUniverseFilters
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        riskLevelFilter={riskLevelFilter}
        onRiskLevelChange={handleRiskLevelChange}
        coverageStatusFilter={coverageStatusFilter}
        onCoverageStatusChange={handleCoverageStatusChange}
        onExport={handleExport}
        onAddEntity={handleAddEntity}
      />

      {/* Statistics Cards */}
      <AuditUniverseStats data={filteredData} />

      {/* Table */}
      <AuditUniverseTable data={currentData} />

      <AuditUniversePagination
        currentPage={currentPage}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={totalItems}
        onPageChange={handlePageChange}
      />

      <div className="bg-[#FAF5FF] p-5 rounded text-[#6B21A8]">
        <span className="font-bold ">💡 Tip:</span> Click "Configure Fields" to customize classification fields to match your organization's structure. Fields can be renamed to suit your needs (e.g., "Process" → "Function", "Business Unit" → "Division").
      </div>
    </div>
  );
}