"use client";

import { useMemo, useState } from "react";
import { BsLightbulbFill } from "react-icons/bs";
import { AddEntityDialog } from "./_components/AddEntityDialog";
import { AdvancedFiltersDialog } from "./_components/AdvancedFiltersDialog";
import { AuditUniverseFilters } from "./_components/AuditUniverseFilters";
import { AuditUniverseHeader } from "./_components/AuditUniverseHeader";
import { AuditUniversePagination } from "./_components/AuditUniversePagination";
import { AuditUniverseStats } from "./_components/AuditUniverseStats";
import { AuditUniverseTable } from "./_components/AuditUniverseTable";
import { EntityDetailsDialog } from "./_components/EntityDetailsDialog";
import { exportToExcel } from "./_components/exportUtils";
import { mockAuditData } from "./_components/mockData";
import type { AuditEntity } from "./_components/types";

export default function AuditUniverse() {
  // Data state - now mutable
  const [auditData, setAuditData] = useState<AuditEntity[]>(mockAuditData);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [riskLevelFilter, setRiskLevelFilter] = useState("all");
  const [coverageStatusFilter, setCoverageStatusFilter] = useState("all");

  // Advanced filters
  const [processFilter, setProcessFilter] = useState("all");
  const [businessUnitFilter, setBusinessUnitFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  // Dialog states
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<AuditEntity | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Fixed at 10 items per page

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    return auditData.filter((item) => {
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

      // Advanced filters
      const matchesProcess = processFilter === "all" || item.process === processFilter;
      const matchesBusinessUnit = businessUnitFilter === "all" || item.businessUnit === businessUnitFilter;
      const matchesLocation = locationFilter === "all" || item.location === locationFilter;
      const matchesDepartment = departmentFilter === "all" || item.department === departmentFilter;

      return matchesSearch && matchesRiskLevel && matchesCoverageStatus &&
        matchesProcess && matchesBusinessUnit && matchesLocation && matchesDepartment;
    });
  }, [auditData, searchQuery, riskLevelFilter, coverageStatusFilter, processFilter, businessUnitFilter, locationFilter, departmentFilter]);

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
    // Export filtered data to Excel
    exportToExcel(filteredData, 'Audit_Universe_Export');
  };

  const handleAddEntity = () => {
    setIsEditMode(false);
    setSelectedEntity(null);
    setIsAddDialogOpen(true);
  };

  const handleViewEntity = (entity: AuditEntity) => {
    setSelectedEntity(entity);
    setIsDetailsDialogOpen(true);
  };

  const handleEditEntity = (entity: AuditEntity) => {
    setSelectedEntity(entity);
    setIsEditMode(true);
    setIsDetailsDialogOpen(false);
    setIsAddDialogOpen(true);
  };

  const handleDeleteEntity = (entity: AuditEntity) => {
    if (confirm(`Are you sure you want to delete "${entity.entity}"?`)) {
      setAuditData(prev => prev.filter(item => item.id !== entity.id));
    }
  };

  const handleSaveEntity = (entity: any) => {
    // Generate a new ID
    const newId = `AE${String(auditData.length + 1).padStart(3, '0')}`;

    // Determine risk level based on selected risks (you can customize this logic)
    const riskLevel: AuditEntity['riskLevel'] = entity.linkedRisks.includes('IM055') || entity.linkedRisks.includes('IM056')
      ? 'CRITICAL'
      : entity.linkedRisks.includes('IM058') || entity.linkedRisks.includes('IM059')
        ? 'HIGH'
        : 'MEDIUM';

    // Calculate next due date based on audit frequency
    const getNextDueDate = (frequency: string) => {
      const today = new Date();
      switch (frequency) {
        case 'monthly': return new Date(today.setMonth(today.getMonth() + 1)).toISOString().split('T')[0];
        case 'quarterly': return new Date(today.setMonth(today.getMonth() + 3)).toISOString().split('T')[0];
        case 'semi-annual': return new Date(today.setMonth(today.getMonth() + 6)).toISOString().split('T')[0];
        case 'annual': return new Date(today.setFullYear(today.getFullYear() + 1)).toISOString().split('T')[0];
        case 'biennial': return new Date(today.setFullYear(today.getFullYear() + 2)).toISOString().split('T')[0];
        default: return new Date(today.setMonth(today.getMonth() + 3)).toISOString().split('T')[0];
      }
    };

    // Create new audit entity
    const newEntity: AuditEntity = {
      id: newId,
      entity: entity.entityName,
      process: entity.process,
      businessUnit: entity.businessUnit,
      location: entity.location,
      linkedRisks: entity.linkedRisks,
      riskLevel: riskLevel,
      lastAudit: '-',
      nextDue: getNextDueDate(entity.auditFrequency),
      coverageStatus: 'never-audited'
    };

    // Add to end of data
    setAuditData(prev => [...prev, newEntity]);

    // Go to last page to see the new entity
    const newTotalPages = Math.ceil((auditData.length + 1) / itemsPerPage);
    setCurrentPage(newTotalPages);
  };

  const handleUpdateEntity = (entity: any) => {
    // Determine risk level based on selected risks
    const riskLevel: AuditEntity['riskLevel'] = entity.linkedRisks.includes('IM055') || entity.linkedRisks.includes('IM056')
      ? 'CRITICAL'
      : entity.linkedRisks.includes('IM058') || entity.linkedRisks.includes('IM059')
        ? 'HIGH'
        : 'MEDIUM';

    // Update the entity in the data
    setAuditData(prev => prev.map(item =>
      item.id === entity.id
        ? {
          ...item,
          entity: entity.entityName,
          process: entity.process,
          businessUnit: entity.businessUnit,
          location: entity.location,
          linkedRisks: entity.linkedRisks,
          riskLevel: riskLevel,
        }
        : item
    ));
  };

  const handleConfigurationSaved = () => {
    // Reload data from backend or refresh the table
    console.log('Configuration saved, refreshing audit universe data...');
    // You can add logic here to refetch data from your API
    // For now, we'll just force a re-render
    setAuditData([...auditData]);
  };

  return (
    <div className="space-y-6 bg-[#FFFFFF] dark:bg-[#161616] rounded-2xl p-5">
      {/* Header */}
      <AuditUniverseHeader onConfigurationSaved={handleConfigurationSaved} />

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
        onMoreFilters={() => setIsAdvancedFiltersOpen(true)}
      />

      {/* Advanced Filters Dialog */}
      <AdvancedFiltersDialog
        open={isAdvancedFiltersOpen}
        onOpenChange={setIsAdvancedFiltersOpen}
        processFilter={processFilter}
        onProcessChange={setProcessFilter}
        businessUnitFilter={businessUnitFilter}
        onBusinessUnitChange={setBusinessUnitFilter}
        locationFilter={locationFilter}
        onLocationChange={setLocationFilter}
        departmentFilter={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
        onClearFilters={() => {
          setProcessFilter("all");
          setBusinessUnitFilter("all");
          setLocationFilter("all");
          setDepartmentFilter("all");
        }}
        onApplyFilters={() => {
          setCurrentPage(1);
        }}
      />

      {/* Add/Edit Entity Dialog */}
      <AddEntityDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddEntity={handleSaveEntity}
        onUpdateEntity={handleUpdateEntity}
        editMode={isEditMode}
        entityToEdit={selectedEntity}
      />

      {/* Entity Details Dialog */}
      <EntityDetailsDialog
        open={isDetailsDialogOpen}
        onOpenChange={setIsDetailsDialogOpen}
        entity={selectedEntity}
        onEdit={() => {
          if (selectedEntity) {
            handleEditEntity(selectedEntity);
          }
        }}
        onCreateAudit={() => {
          console.log("Create audit for:", selectedEntity);
          // Add your create audit logic here
        }}
      />

      {/* Statistics Cards */}
      <AuditUniverseStats data={filteredData} />

      {/* Table */}
      <AuditUniverseTable
        data={currentData}
        onView={handleViewEntity}
        onEdit={handleEditEntity}
        onDelete={handleDeleteEntity}
      />

      <AuditUniversePagination
        currentPage={currentPage}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={totalItems}
        onPageChange={handlePageChange}
      />

      <div className="bg-[#07838F1A] p-2 rounded-lg flex items-center gap-2">
        <span><BsLightbulbFill className="text-[#E69F00]" /></span>
        <div className="text-[#055091] text-sm">
          <span className="font-semibold">Tip:</span> Click &quot;Configure Fields&quot; to customize classification fields to match your organization&apos;s structure. Fields can be renamed to suit your needs (e.g., &quot;Process&quot; → &quot;Function&quot;, &quot;Business Unit&quot; → &quot;Division&quot;).
        </div>
      </div>
    </div>
  );
}