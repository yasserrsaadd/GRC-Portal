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
import { Filter } from "lucide-react";

interface ConfigField {
  id: string;
  name: string;
  enabled: boolean;
  options: string[];
}

interface AdvancedFiltersDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  configFields: ConfigField[];
  filters: Record<string, string>;
  onFilterChange: (fieldName: string, value: string) => void;
  onClearFilters: () => void;
  onApplyFilters: () => void;
}

export function AdvancedFiltersDialog({
  open,
  onOpenChange,
  configFields,
  filters,
  onFilterChange,
  onClearFilters,
  onApplyFilters,
}: AdvancedFiltersDialogProps) {
  const hasActiveFilters = filters ? Object.values(filters).some(value => value !== "all") : false;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background border-none">
        <DialogHeader className="bg-primary text-white p-4 -m-6 mb-6 rounded-t-lg">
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
              {/* Dynamic filters based on config fields */}
              {configFields && configFields.length > 0 ? (
                configFields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {field.name}
                    </label>
                    <Select
                      value={filters?.[field.name] || "all"}
                      onValueChange={(value) => onFilterChange(field.name, value)}
                    >
                      <SelectTrigger className="w-full border-border-main">
                        <SelectValue placeholder={`All ${field.name}`} />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border-main">
                        <SelectItem value="all">All {field.name}</SelectItem>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center text-gray-500 dark:text-gray-400 py-8">
                  No classification fields configured. Go to Configure Fields to add filters.
                </div>
              )}
            </div>
          </div>

          {/* Filter Summary */}
          <div className="bg-teal-50 dark:bg-teal-900/20 border border-active-tabs rounded-lg p-4">
            <div className="flex items-start gap-2">
              <Filter className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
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
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-border-main mt-6">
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
              className="border-border-main"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                onApplyFilters();
                onOpenChange(false);
              }}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
