"use client";

import Requests from "@/lib/api";
import { useEffect, useMemo, useState } from "react";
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
import type { AuditEntity } from "./_components/types";

export default function AuditUniverse() {
  // Data state - now mutable
  const [auditData, setAuditData] = useState<AuditEntity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Stats from API
  const [stats, setStats] = useState({
    scheduledThisYear: 0,
    auditsOverdue: 0,
    criticalRiskEntities: 0,
  });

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
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Fetch audit universe data
  const fetchAuditUniverse = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await Requests.S3.getAllAuditUniverse(currentPage, itemsPerPage);

      // Transform API response to match AuditEntity interface
      const transformedData: AuditEntity[] = response.data.map((item: any) => ({
        id: item.id, // UUID for API operations
        entityId: item.entityId, // Display ID like ENT-001
        entity: item.entityName,
        process: item.configuredFields?.process || '-',
        businessUnit: item.configuredFields?.businessUnit || '-',
        location: item.configuredFields?.location || '-',
        department: item.configuredFields?.department || undefined,
        linkedRisks: item.linkedRisks || [],
        riskLevel: item.riskLevel || 'MEDIUM',
        lastAudit: item.lastAudit || '-',
        nextDue: item.nextDue || '-',
        coverageStatus: item.coverageStatus || 'never-audited',
      }));

      setAuditData(transformedData);
      setTotalPages(response.totalPages || 1);
      setTotalItems(response.totalItems || transformedData.length);

      // Set stats from API response
      setStats({
        scheduledThisYear: response.scheduledThisYear || 0,
        auditsOverdue: response.auditsOverdue || 0,
        criticalRiskEntities: response.criticalRiskEntities || 0,
      });
    } catch (err) {
      console.error('Error fetching audit universe data:', err);
      setError('Failed to load audit universe data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch audit universe data on mount
  useEffect(() => {
    fetchAuditUniverse();
  }, [currentPage, itemsPerPage]);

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

  // Calculate display indices
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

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

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const handleExport = () => {
    // Export filtered data to Excel
    exportToExcel(auditData, 'Audit_Universe_Export');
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

  const handleDeleteEntity = async (entity: AuditEntity) => {
    try {
      await Requests.S3.deleteOneAuditUniverse(entity.id);
      // Refetch data after successful deletion
      await fetchAuditUniverse();
    } catch (err) {
      console.error('Error deleting audit universe:', err);
      alert('Failed to delete audit universe. Please try again.');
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
      entityId: newId, // Same as id for now, will be set by backend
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
    setAuditData([...auditData]);
  };

  return (
    <div className="space-y-6 bg-background border border-border-main rounded-xl p-5">
      {/* Header */}
      <AuditUniverseHeader onConfigurationSaved={handleConfigurationSaved} />

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">Loading audit universe data...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      {/* Main Content */}
      {!isLoading && !error && (
        <>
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
          <AuditUniverseStats
            totalItems={totalItems}
            stats={stats}
          />

          {/* Table */}
          {isTableLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#07838F] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">Loading...</p>
              </div>
            </div>
          ) : (
            <AuditUniverseTable
              data={auditData}
              onView={handleViewEntity}
              onEdit={handleEditEntity}
              onDelete={handleDeleteEntity}
            />
          )}

          <AuditUniversePagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />

          <div className="bg-active-tabs p-2 rounded-lg flex items-center gap-2">
            <span><BsLightbulbFill className="text-warning" /></span>
            <div className="text-info-active text-sm">
              <span className="font-semibold">Tip:</span> Click &quot;Configure Fields&quot; to customize classification fields to match your organization&apos;s structure. Fields can be renamed to suit your needs (e.g., &quot;Process&quot; → &quot;Function&quot;, &quot;Business Unit&quot; → &quot;Division&quot;).
            </div>
          </div>
        </>
      )}
    </div>
  );
}