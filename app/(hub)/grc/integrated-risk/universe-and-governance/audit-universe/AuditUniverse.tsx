"use client";

import { useAlertActions } from '@/context/alert-context';
import Requests from "@/lib/api";
import { useCallback, useEffect, useMemo, useState } from "react";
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
  const { addAlert } = useAlertActions();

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

  // Advanced filters - dynamic based on config fields
  const [advancedFilters, setAdvancedFilters] = useState<Record<string, string>>({});

  // Dialog states
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<AuditEntity | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Config fields state
  const [configFields, setConfigFields] = useState<Array<{ id: string; name: string; enabled: boolean; options: string[] }>>([]);

  // Fetch configuration fields
  const fetchConfigFields = useCallback(async () => {
    try {
      const response = await Requests.S3.getAllConfigs();
      const enabledFields = response.data.filter((field: any) => field.enabled);
      setConfigFields(enabledFields);
    } catch (error) {
      console.error('Error fetching config fields:', error);
      setConfigFields([]);
    }
  }, []);

  // Fetch audit universe data
  const fetchAuditUniverse = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await Requests.S3.getAllAuditUniverse(currentPage, itemsPerPage);

      // Transform API response to match AuditEntity interface
      const transformedData: AuditEntity[] = response.data.map((item: any) => ({
        id: item.id, // UUID for API operations
        entityId: item.entityId, // Display ID like ENT-001
        entity: item.entityName,
        configuredFields: item.configuredFields || {}, // Store all configured fields
        // Keep backward compatibility
        process: item.configuredFields?.Process || '-',
        businessUnit: item.configuredFields?.['Business Unit'] || '-',
        location: item.configuredFields?.Location || '-',
        department: item.configuredFields?.Department || undefined,
        linkedRisks: item.linkedRisks || [],
        riskLevel: item.riskLevel || 'MEDIUM',
        lastAudit: item.lastAudit || '-',
        nextDue: item.nextDue || '-',
        coverageStatus: item.coverageStatus || 'Never audited',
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
      addAlert({
        type: 'error',
        title: 'Data Fetch Error',
        description: `Failed to load audit universe data: ${err}`,
        duration: 3000
      });
      setAuditData([]);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, itemsPerPage]);

  // Fetch audit universe data on mount
  useEffect(() => {
    fetchConfigFields();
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

      // Advanced filters - check configuredFields dynamically
      const matchesAdvancedFilters = Object.entries(advancedFilters).every(([fieldName, filterValue]) => {
        if (filterValue === "all") return true;
        return item.configuredFields?.[fieldName] === filterValue;
      });

      return matchesSearch && matchesRiskLevel && matchesCoverageStatus && matchesAdvancedFilters;
    });
  }, [auditData, searchQuery, riskLevelFilter, coverageStatusFilter, advancedFilters]);

  // Calculate display indices and paginated data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);
  const totalFilteredPages = Math.ceil(filteredData.length / itemsPerPage);

  // Handle page change
  const handlePageChange = useCallback((page: number) => {
    if (page >= 1 && page <= totalFilteredPages) {
      setCurrentPage(page);
    }
  }, [totalFilteredPages]);

  // Reset to first page when filters change
  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, []);

  const handleRiskLevelChange = useCallback((value: string) => {
    setRiskLevelFilter(value);
    setCurrentPage(1);
  }, []);

  const handleCoverageStatusChange = useCallback((value: string) => {
    setCoverageStatusFilter(value);
    setCurrentPage(1);
  }, []);

  const handleItemsPerPageChange = useCallback((value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  }, []);

  const handleExport = useCallback(() => {
    // Export filtered data to Excel with dynamic config fields
    exportToExcel(filteredData, configFields, 'Audit_Universe_Export');
  }, [filteredData, configFields]);

  const handleAddEntity = useCallback(() => {
    setIsEditMode(false);
    setSelectedEntity(null);
    setIsAddDialogOpen(true);
  }, []);

  const handleViewEntity = useCallback((entity: AuditEntity) => {
    setSelectedEntity(entity);
    setIsDetailsDialogOpen(true);
  }, []);

  const handleEditEntity = useCallback((entity: AuditEntity) => {
    setSelectedEntity(entity);
    setIsEditMode(true);
    setIsDetailsDialogOpen(false);
    setIsAddDialogOpen(true);
  }, []);

  const handleDeleteEntity = useCallback(async (entity: AuditEntity) => {

    try {
      setIsTableLoading(true);
      await Requests.S3.deleteOneAuditUniverse(entity.id);
      // Refetch data after successful deletion
      await fetchAuditUniverse();
      addAlert({
        type: 'success',
        title: 'Success',
        description: 'Entity deleted successfully',
        duration: 3000
      });
    } catch (err) {
      console.error('Error deleting audit universe:', err);
      setError('Failed to delete audit universe. Please try again.');
      addAlert({
        type: 'error',
        title: 'Delete Error',
        description: `Failed to delete entity: ${err}`,
        duration: 3000
      });
    } finally {
      setIsTableLoading(false);
    }
  }, [fetchAuditUniverse]);

  const handleSaveEntity = useCallback(async (entity: any) => {
    // Refresh data from API to get the newly created entity
    await fetchAuditUniverse();
  }, [fetchAuditUniverse]);

  const handleUpdateEntity = useCallback((updatedData: any) => {
    // Update the entity in the data
    setAuditData(prev => prev.map(item =>
      item.id === updatedData.id
        ? {
          ...item,
          // Update only changed fields
          ...(updatedData.entityName && { entity: updatedData.entityName }),
          ...(updatedData.configuredFields && {
            configuredFields: updatedData.configuredFields,
            // Also update individual fields for backward compatibility
            process: updatedData.configuredFields['Process'] || item.process,
            businessUnit: updatedData.configuredFields['Business Unit'] || item.businessUnit,
            location: updatedData.configuredFields['Location'] || item.location,
            department: updatedData.configuredFields['Department'] || item.department,
          }),
          ...(updatedData.linkedRisks && { linkedRisks: updatedData.linkedRisks }),
          ...(updatedData.coverageStatus && { coverageStatus: updatedData.coverageStatus }),
        }
        : item
    ));

    // Refresh data from API to get updated values
    fetchAuditUniverse();
  }, [fetchAuditUniverse]);

  const handleConfigurationSaved = useCallback(() => {
    fetchConfigFields();
    fetchAuditUniverse();
  }, [fetchConfigFields, fetchAuditUniverse]);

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
            configFields={configFields}
            filters={advancedFilters}
            onFilterChange={(fieldName, value) => {
              setAdvancedFilters(prev => ({ ...prev, [fieldName]: value }));
            }}
            onClearFilters={() => {
              setAdvancedFilters({});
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
            totalEntities={totalItems}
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
              data={paginatedData}
              configFields={configFields}
              onView={handleViewEntity}
              onEdit={handleEditEntity}
              onDelete={handleDeleteEntity}
            />
          )}

          <AuditUniversePagination
            currentPage={currentPage}
            totalPages={totalFilteredPages}
            startIndex={startIndex}
            endIndex={Math.min(endIndex, filteredData.length)}
            totalItems={filteredData.length}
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