"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { BiWorld } from "react-icons/bi";
import { BsStarFill } from "react-icons/bs";
import { metricData } from "./MetricData";
import MetricSearch from "./MetricSearch";

type Metric = {
  id: string;
  title: string;
  category: string;
  unit: string;
  type: string;
  framework?: string[];
};

export default function MetricLibrary() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedFrameworks, setSelectedFrameworks] = useState<string[]>([]);

  // Filter metrics based on search and filters
  const filteredMetrics = useMemo(() => {
    return metricData.filter((metric: Metric) => {
      // Search filter
      const matchesSearch =
        !searchTerm ||
        metric.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        metric.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        metric.framework?.some((f) =>
          f.toLowerCase().includes(searchTerm.toLowerCase())
        );

      // Category filter
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(metric.category);

      // Framework filter
      const matchesFramework =
        selectedFrameworks.length === 0 ||
        metric.framework?.some((f) => selectedFrameworks.includes(f));

      return matchesSearch && matchesCategory && matchesFramework;
    });
  }, [searchTerm, selectedCategories, selectedFrameworks]);

  function getFrameworkClass(f: string) {
    if (f.startsWith("GRI")) return "bg-blue-50 text-blue-800";
    if (f.startsWith("ISSB")) return "bg-green-50 text-green-800";
    if (f.startsWith("GCC")) return "bg-purple-50 text-purple-800";
    if (f.startsWith("CSRD")) return "bg-amber-50 text-amber-800";
    return "bg-slate-100 text-slate-800";
  }

  return (
    <div className="mx-auto px-4 py-6">
      {/* Search and Filter Component */}
      <div className="mb-6">
        <MetricSearch
          onSearch={setSearchTerm}
          onCategoryFilter={setSelectedCategories}
          onFrameworkFilter={setSelectedFrameworks}
        />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full text-text">
        {filteredMetrics.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground text-lg">No metrics found matching your criteria.</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          filteredMetrics.map((metric: Metric) => (
          <div key={metric.id} className="mb-0 p-4 bg-background rounded-lg shadow-sm flex flex-col h-full border-primary-foreground border-2 space-y-2 justify-between">
            <div>
            <div className=" px-0 mb-2 flex items-center gap-2">
              <span className="bg-primary-muted/30 p-1 rounded-full"><BiWorld className="text-primary-main"/></span>
              <h3 className="text-lg font-bold mb-1 text-text">{metric.title}</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{metric.id}</p>
            <h4 className="font-semibold  text-text-muted">Category: <span className="font-normal text-black bg-green-50 rounded-lg px-1">{metric.category}</span></h4>
            <h4 className="font-semibold  text-text-muted">Unit: <span className="font-normal">{metric.unit}</span></h4>
            <h4 className="font-semibold  text-text-muted">Type: <span className="font-normal">{metric.type}</span></h4>
            {metric.framework && (
              <div className="my-2">
                <h3 className="w-full font-semibold mb-2 text-text-muted">Frameworks Mappings:</h3>
                <ul className="flex flex-wrap gap-3">
                  {metric.framework.map((framework) => (
                    <li className={cn("flex flex-nowrap items-center gap-2 py-1 px-2 rounded-2xl whitespace-nowrap", getFrameworkClass(framework))} key={framework}>{framework} <BsStarFill className="text-yellow-400 " /></li>
                  ))}
                </ul>
              </div>
            )}</div>
            <Button 
              onClick={() => router.push(`/Insights-reporting/esg-reporting-suite/update-metric?metricId=${metric.id}`)}
            >
              Update Metric
            </Button>
          </div>
          ))
        )}
      </div>
    </div>
  );
}
