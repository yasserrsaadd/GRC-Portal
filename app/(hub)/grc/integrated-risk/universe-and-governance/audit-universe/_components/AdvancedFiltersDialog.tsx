"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, X } from "lucide-react";

interface AdvancedFiltersDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  processFilter: string;
  onProcessChange: (value: string) => void;
  businessUnitFilter: string;
  onBusinessUnitChange: (value: string) => void;
  locationFilter: string;
  onLocationChange: (value: string) => void;
  departmentFilter: string;
  onDepartmentChange: (value: string) => void;
  onClearFilters: () => void;
  onApplyFilters: () => void;
}

export function AdvancedFiltersDialog({
  open,
  onOpenChange,
  processFilter,
  onProcessChange,
  businessUnitFilter,
  onBusinessUnitChange,
  locationFilter,
  onLocationChange,
  departmentFilter,
  onDepartmentChange,
  onClearFilters,
  onApplyFilters,
}: AdvancedFiltersDialogProps) {
  const hasActiveFilters = 
    processFilter !== "all" ||
    businessUnitFilter !== "all" ||
    locationFilter !== "all" ||
    departmentFilter !== "all";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-white dark:bg-[#262626]">
        <DialogHeader className="bg-[#359A9B] text-white p-4 -m-6 mb-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl font-semibold text-white">
                Advanced Filters
              </DialogTitle>
              <p className="text-sm text-white/80 mt-1">
                Refine your audit universe search
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Additional Classification Filters Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Additional Classification Filters
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Process Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Process
                </label>
                <Select value={processFilter} onValueChange={onProcessChange}>
                  <SelectTrigger className="w-full border-[#E8E7EA] dark:border-gray-600">
                    <SelectValue placeholder="All Process" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#262626] border-[#E8E7EA]">
                    <SelectItem value="all">All Process</SelectItem>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="IT Security">IT Security</SelectItem>
                    <SelectItem value="ESG Reporting">ESG Reporting</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Business Unit Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Business Unit
                </label>
                <Select value={businessUnitFilter} onValueChange={onBusinessUnitChange}>
                  <SelectTrigger className="w-full border-[#E8E7EA] dark:border-gray-600">
                    <SelectValue placeholder="All Business Units" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#262626] border-[#E8E7EA]">
                    <SelectItem value="all">All Business Units</SelectItem>
                    <SelectItem value="Supply Chain">Supply Chain</SelectItem>
                    <SelectItem value="Corporate">Corporate</SelectItem>
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Location
                </label>
                <Select value={locationFilter} onValueChange={onLocationChange}>
                  <SelectTrigger className="w-full border-[#E8E7EA] dark:border-gray-600">
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#262626] border-[#E8E7EA]">
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="Global">Global</SelectItem>
                    <SelectItem value="HQ - London">HQ - London</SelectItem>
                    <SelectItem value="All Locations">All Locations</SelectItem>
                    <SelectItem value="EMEA">EMEA</SelectItem>
                    <SelectItem value="Americas">Americas</SelectItem>
                    <SelectItem value="APAC">APAC</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Department Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Department
                </label>
                <Select value={departmentFilter} onValueChange={onDepartmentChange}>
                  <SelectTrigger className="w-full border-[#E8E7EA] dark:border-gray-600">
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#262626] border-[#E8E7EA]">
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Sustainability">Sustainability</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Filter Summary */}
          {hasActiveFilters && (
            <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Filter className="h-4 w-4 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-teal-900 dark:text-teal-100 text-sm mb-1">
                    Filter Summary
                  </h4>
                  <p className="text-sm text-teal-800 dark:text-teal-200">
                    Apply classification filters to narrow down your audit universe
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-gray-700 mt-6">
          <Button
            variant="ghost"
            onClick={onClearFilters}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            Clear All Filters
          </Button>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-[#E8E7EA] dark:border-gray-600"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                onApplyFilters();
                onOpenChange(false);
              }}
              className="bg-[#359A9B] hover:bg-[#2d8384] text-white"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
