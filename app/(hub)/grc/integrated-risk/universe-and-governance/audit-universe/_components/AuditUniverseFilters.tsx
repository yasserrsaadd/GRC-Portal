import { Download, Filter, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AuditUniverseFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  riskLevelFilter: string;
  onRiskLevelChange: (value: string) => void;
  coverageStatusFilter: string;
  onCoverageStatusChange: (value: string) => void;
  onExport?: () => void;
  onAddEntity?: () => void;
  onMoreFilters?: () => void;
}

export function AuditUniverseFilters({
  searchQuery,
  onSearchChange,
  riskLevelFilter,
  onRiskLevelChange,
  coverageStatusFilter,
  onCoverageStatusChange,
  onExport,
  onAddEntity,
  onMoreFilters
}: AuditUniverseFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      {/* Search Input */}
      <div className="relative flex-1 w-full sm:w-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#B6B5BF]" />
        <Input
          type="text"
          placeholder="Search auditable entities..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 w-full border-border-main rounded-md"
        />
      </div>

      {/* Risk Level Filter */}
      <Select value={riskLevelFilter} onValueChange={onRiskLevelChange}>
        <SelectTrigger className="w-full sm:w-[180px] border-border-main">
          <SelectValue placeholder="All Risk Levels" />
        </SelectTrigger>
        <SelectContent className="bg-background border-border-main">
          <SelectItem value="all">All Risk Levels</SelectItem>
          <SelectItem value="CRITICAL">Critical</SelectItem>
          <SelectItem value="HIGH">High</SelectItem>
          <SelectItem value="MEDIUM">Medium</SelectItem>
          <SelectItem value="LOW">Low</SelectItem>
        </SelectContent>
      </Select>

      {/* Coverage Status Filter */}
      <Select value={coverageStatusFilter} onValueChange={onCoverageStatusChange}>
        <SelectTrigger className="w-full sm:w-[200px] border-border-main">
          <SelectValue placeholder="All Coverage Status" />
        </SelectTrigger>
        <SelectContent className="bg-background border-border-main">
          <SelectItem value="all">All Coverage Status</SelectItem>
          <SelectItem value="overdue">Overdue</SelectItem>
          <SelectItem value="due-soon">Due Soon</SelectItem>
          <SelectItem value="scheduled">Scheduled</SelectItem>
          <SelectItem value="on-track">On Track</SelectItem>
          <SelectItem value="never-audited">Never Audited</SelectItem>
        </SelectContent>
      </Select>

      {/* More Filters Button */}
      <Button
        variant="outline"
        className="w-full sm:w-auto bg-background border-border-main"
        onClick={onMoreFilters}
      >
        <Filter className="h-4 w-4 mr-2" />
        More Filters
      </Button>

      {/* Export Button */}
      <Button
        variant="outline"
        className="w-full sm:w-auto bg-background border-border-main"
        onClick={onExport}
      >
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>

      {/* Add Entity Button */}
      <Button
        className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:shadow-lg transition font-semibold"
        onClick={onAddEntity}
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Entity
      </Button>
    </div>
  );
}
