"use client"

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Requests from "@/lib/api";
import { Filter } from "@/public/assets/icons";
import ReportCard from "../../../_components/LastReport/ReportCard";


const History = () => {
  const [reports, setReports] = useState([]);
  const [displayedCount, setDisplayedCount] = useState(10);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [frameworkFilter, setFrameworkFilter] = useState<string>("");
  const [yearFilter, setYearFilter] = useState<string>("");


  useEffect(() => {
    const fetchReports = async () => {
      try {
        const reportsData = await Requests.ISSB.getReports({ limit: 1000 });
        setReports(reportsData || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
        // Set empty array on error to prevent UI issues
        setReports([]);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const filterReports = () => {
    return reports.filter((report: any) => {
      const matchesSearch = searchQuery
        ? report.framework
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        report.id?.toString().includes(searchQuery)
        : true;

      const matchesStatus = statusFilter && statusFilter !== ""
        ? report.status === statusFilter
        : true;

      const matchesFramework = frameworkFilter && frameworkFilter !== ""
        ? report.framework === frameworkFilter
        : true;

      const reportYear = report.created_at
        ? new Date(report.created_at).getFullYear().toString()
        : null;
      const matchesYear = yearFilter && yearFilter !== "" ? reportYear === yearFilter : true;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesFramework &&
        matchesYear
      );
    });
  };

  const loadMore = () => {
    setDisplayedCount((prev) => prev + 10);
  };

  const availableYears = Array.from(
    new Set(
      reports
        .filter((report: any) => report.created_at)
        .map((report: any) =>
          new Date(report.created_at).getFullYear().toString()
        )
    )
  ).sort((a, b) => parseInt(b) - parseInt(a));

  const filteredReports = filterReports();
  const displayedReports = filteredReports.slice(0, displayedCount);
  const hasMoreReports = displayedCount < filteredReports.length;


  return (
        <div className="bg-white transition-all dark:bg-bg-3">
          <div className="flex flex-col lg:flex-row justify-between w-full gap-4 items-stretch lg:items-center my-8">
            <Input
              type="text"
              placeholder="Search"
              className="rounded w-full lg:w-1/3 border-[#E8E7EA]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 w-full lg:w-auto lg:flex-1">
              <div className="text-[#494949] dark:text-[#A8B7B8] inline-flex items-center gap-2 shrink-0">
                <span>
                  <Filter />
                </span>
                Filters:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:flex-1">
                <Select
                  value={statusFilter || "all"}
                  onValueChange={(value) => setStatusFilter(value === "all" ? "" : value)}
                >
                  <SelectTrigger className="w-full border-[#E8E7EA]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-bg-3">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={frameworkFilter || "all"}
                  onValueChange={(value) => setFrameworkFilter(value === "all" ? "" : value)}
                >
                  <SelectTrigger className="w-full border-[#E8E7EA]">
                    <SelectValue placeholder="Framework" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-bg-3">
                    <SelectItem value="all">All Frameworks</SelectItem>
                    <SelectItem value="ISSB">ISSB</SelectItem>
                    <SelectItem value="GRI">GRI</SelectItem>
                    <SelectItem value="TNFD">TNFD</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={yearFilter || "all"}
                  onValueChange={(value) => setYearFilter(value === "all" ? "" : value)}
                >
                  <SelectTrigger className="w-full border-[#E8E7EA]">
                    <SelectValue placeholder="Year" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-bg-3">
                    <SelectItem value="all">All Years</SelectItem>
                    {availableYears.map((year) => (
                      <SelectItem key={year} value={year}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#29919B]"></div>
            </div>
          ) : (
            <div>
              {displayedReports.length > 0 ? (
                displayedReports.map((report: any) => (
                  <ReportCard
                    key={report.id}
                    previousReportid={report.id}
                    framework={report.framework}
                    status={report.status}
                    createdAt={report.created_at}
                    updatedAt={report.updated_at}
                  />
                ))
              ) : (
                <p className="text-center text-[#494949] dark:text-[#A8B7B8] font-medium">
                  No reports match your filters.
                </p>
              )}
              {hasMoreReports && (
                <div className="flex justify-center mt-4">
                  <button
                    onClick={loadMore}
                    className="bg-primary text-white px-6 py-2 rounded-full hover:bg-[#07838fce]"
                  >
                    Load More
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
  );
};
export default History;