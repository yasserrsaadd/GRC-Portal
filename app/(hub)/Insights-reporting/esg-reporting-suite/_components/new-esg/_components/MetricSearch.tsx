
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { metricData } from "./MetricData";

type MetricSearchProps = {
  onSearch?: (searchTerm: string) => void;
  onCategoryFilter?: (categories: string[]) => void;
  onFrameworkFilter?: (frameworks: string[]) => void;
};

export default function MetricSearch({
  onSearch,
  onCategoryFilter,
  onFrameworkFilter,
}: MetricSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedFrameworks, setSelectedFrameworks] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Extract unique categories from metric data
  const allCategories = Array.from(
    new Set(metricData.map((m) => m.category))
  ).sort();

  // Extract unique frameworks from metric data
  const allFrameworks = Array.from(
    new Set(metricData.flatMap((m) => m.framework || []))
  ).sort();

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleCategoryToggle = (category: string) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    setSelectedCategories(updated);
    onCategoryFilter?.(updated);
  };

  const handleFrameworkToggle = (framework: string) => {
    const updated = selectedFrameworks.includes(framework)
      ? selectedFrameworks.filter((f) => f !== framework)
      : [...selectedFrameworks, framework];
    setSelectedFrameworks(updated);
    onFrameworkFilter?.(updated);
  };

  const getCategoryLabel = () => {
    if (selectedCategories.length === 0) {
      return `All categories (${allCategories.length})`;
    }
    return `${selectedCategories.length} selected`;
  };

  const getFrameworkLabel = () => {
    if (selectedFrameworks.length === 0) {
      return "All frameworks";
    }
    return `${selectedFrameworks.length} selected`;
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 w-full">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, ID, or code"
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10 pr-4 py-2 w-full"
          />
        </div>

        {/* Category Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="min-w-[200px] justify-between">
              {getCategoryLabel()}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px] bg-primary-foreground border-0">
            {allCategories.map((category) => (
              <DropdownMenuCheckboxItem
                key={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => handleCategoryToggle(category)}
                className="hover:bg-secondary"
              >
                {category}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Framework Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="min-w-[180px] justify-between">
              {getFrameworkLabel()}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[250px] max-h-[300px] overflow-y-auto bg-primary-foreground border-0">
            {allFrameworks.map((framework) => (
              <DropdownMenuCheckboxItem
                key={framework}
                checked={selectedFrameworks.includes(framework)}
                onCheckedChange={() => handleFrameworkToggle(framework)}
                className="hover:bg-secondary"
              >
                {framework}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Filter Toggle Button */}
        {/* <Button
          variant={showFilters ? "default" : "outline"}
          onClick={() => setShowFilters(!showFilters)}
          className="gap-2"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </Button> */}
      </div>

      {/* Active Filters Summary */}
      {(selectedCategories.length > 0 || selectedFrameworks.length > 0 || searchTerm) && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Active filters:</span>
          {searchTerm && (
            <span className="bg-slate-100 px-2 py-1 rounded">
              Search: "{searchTerm}"
            </span>
          )}
          {selectedCategories.length > 0 && (
            <span className="bg-slate-100 px-2 py-1 rounded">
              {selectedCategories.length} categories
            </span>
          )}
          {selectedFrameworks.length > 0 && (
            <span className="bg-slate-100 px-2 py-1 rounded">
              {selectedFrameworks.length} frameworks
            </span>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategories([]);
              setSelectedFrameworks([]);
              onSearch?.("");
              onCategoryFilter?.([]);
              onFrameworkFilter?.([]);
            }}
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}