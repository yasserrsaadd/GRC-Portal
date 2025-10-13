"use client"

import axios from "axios";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoCheckmarkSharp } from "react-icons/io5";
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CSRD, Filter, GRI, ISSB, TNFD } from "@/public/assets/icons";
import ReportCard from "./_components/LastReport/ReportCard";

// API client using environment variables
const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

// Framework data
const frameworkData = [
  {
    id: 1,
    title: "ISSB",
    subtitle: "International",
    description: "International Sustainability Standards Board - Global baseline for sustainability disclosures",
    features: [
      "Climate-related disclosures IFRS S2",
      "General sustainability requirements (IFRS S1)",
      "Investor-focused reporting",
      "Global applicability"
    ],
    icon: <ISSB />,
    link: "/Insights-reporting/esg-reporting-suite/issb"
  },
  {
    id: 2,
    title: "GRI",
    subtitle: "Comprehensive",
    description: "Taskforce on Nature-related Financial Disclosures - Framework for nature-related risks and opportunities",
    features: [
      "Nature-related risks assessment",
      "Biodiversity impact reporting",
      "LEAP assessment methodology",
      "Scenario analysis requirements"
    ],
    icon: <GRI />,
    link: "/Insights-reporting/esg-reporting-suite/gri"
  },
  {
    id: 3,
    title: "TNFD",
    subtitle: "Nature-focused",
    description: "Global Reporting Initiative - Most widely used sustainability reporting standards",
    features: [
      "Universal standards (GRI 1, 2, 3)",
      "Topic-specific standards",
      "Materiali assessment",
      "Stakeholder engagement focus"
    ],
    icon: <TNFD />,
    link: "/Insights-reporting/esg-reporting-suite/tnfd"
  },
  {
    id: 4,
    title: "CSRD",
    subtitle: "EU Mandatory",
    description: "Corporate Sustainability Reporting Directive - EU mandatory sustainability reporting",
    features: [
      "European Sustainability Reporting Standards",
      "Double materiality assessment",
      "Digital taxonomy requirements",
      "Third-party assurancez"
    ],
    icon: <CSRD />,
    link: "/Insights-reporting/esg-reporting-suite/csrd"
  }
];

const ESGReportingSuite = () => {
  const router = useRouter();
  const [reports, setReports] = useState([]);
  const [displayedCount, setDisplayedCount] = useState(10);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [frameworkFilter, setFrameworkFilter] = useState<string>("");
  const [yearFilter, setYearFilter] = useState<string>("");

  const handleFrameworkDoubleClick = (link: string) => {
    router.push(link);
  };
  useEffect(() => {
    const fetchReports = async () => {
      try {
        if (!ISSB_API_URL) {
          console.error("ISSB API URL is not configured");
          return;
        }
        if (!AUTH_TOKEN) {
          console.error("Authentication token is not configured");
          return;
        }

        const response = await axios.get(`${ISSB_API_URL}/api/v1/reports`, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AUTH_TOKEN}`,
          },
          params: { limit: 1000 }
        });
        setReports(response.data.reports || []);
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
    <div className="flex flex-col gap-5 px-2 py-10 w-full">

      <div>
        <h1 className="text-4xl font-bold text-[#359A9B] dark:text-white">ESG Reporting Suite</h1>
        <p className="text-[#52525299] dark:text-white text-xl font-semibold">
          Create standardised ESG reports with AI assistance and guided workflows
        </p>
      </div>
      <div className="flex flex-col gap-5">
        <div className="rounded-xl w-full border-2 bg-white p-6 shadow-sm transition-all dark:bg-[#282828] dark:text-white border-[#E8E7EA] flex flex-col gap-6">
          <div>
          <h3 className="text-2xl font-bold text-[#494949] dark:text-[#A8B7B8]">Choose Reporting Framework</h3>
          <p className="font-medium text-lg text-[#494949] dark:text-[#A8B7B8]">Select a framework to start creating your ESG report. Each framework has specific requirements and guidelines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {frameworkData.map((framework) => (
              <motion.div
                key={framework.id}
                className="border-2 p-6 py-8 rounded-xl cursor-pointer border-[#52525299] hover:border-[#359A9B] shadow-md"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.1,
                  delay: framework.id * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{
                  y: -3,
                  scale: 1,
                  boxShadow: "0 5px 12.5px rgba(0,0,0,0.15)",
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{
                  y: 2,
                  scale: 1,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  transition: { duration: 0.1 }
                }}
                onDoubleClick={() => handleFrameworkDoubleClick(framework.link)}
              >
                <div
                  className=" mb-4"
                >
                  {framework.icon}
                </div>
                <div className="flex justify-between mb-3">
                  <motion.h4
                    className="text-2xl font-semibold text-[#272727] dark:text-white"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    {framework.title}
                  </motion.h4>
                  <span className="text-sm font-medium text-white rounded-full py-1.5 px-6 bg-[#359A9B]">{framework.subtitle}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{framework.description}</p>
                <motion.ul
                  className="space-y-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + framework.id * 0.1 }}
                >
                  {framework.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      className="text-sm flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.4 + framework.id * 0.1 + index * 0.1,
                        duration: 0.3
                      }}
                      whileHover={{ x: 5 }}
                    >
                      <IoCheckmarkSharp className="mr-2 text-[#359A9B] text-lg font-black" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </div>
          <i className="text-center text-[#359A9B] font-semibold">💡 Double-click on any framework card to start creating a new report</i>
        </div>

        <div className="rounded-xl w-full border-2 bg-white p-6 shadow-sm transition-all dark:bg-[#282828] dark:text-white border-[#E8E7EA]">
          <div>
            <h2 className="text-[28px] font-bold text-[#494949] dark:text-white ">
              Your Reports
            </h2>
            <p className="text-[#494949] font-medium text-lg dark:text-white">
              View, manage, and create ESG reports
            </p>
          </div>
          <div className="flex max-md:flex-col justify-between w-full gap-6 items-center my-8 dark:bg-[#282828] dark:text-white dark:border-[#E8E7EA]">
            <Input
              type="text"
              placeholder="Search"
              className="rounded w-full md:w-1/3 border-[#E8E7EA]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="flex max-md:flex-col items-center justify-between gap-2 w-full md:w-[60%]">
              <div className="text-[#494949] dark:text-[#A8B7B8] inline-flex justify-between items-center gap-2">
                <span>
                  <Filter />
                </span>
                Filters:
              </div>
              <div className="flex items-center justify-between max-md:flex-col gap-2 w-full">
                <Select
                  value={statusFilter || "all"}
                  onValueChange={(value) => setStatusFilter(value === "all" ? "" : value)}
                >
                  <SelectTrigger className="w-[180px] border-[#E8E7EA]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#282828]">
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
                  <SelectTrigger className="w-[180px] border-[#E8E7EA]">
                    <SelectValue placeholder="Framework" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#282828]">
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
                  <SelectTrigger className="w-[180px] border-[#E8E7EA]">
                    <SelectValue placeholder="Year" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#282828]">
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
                    className="bg-[#07838F] text-white px-6 py-2 rounded-full hover:bg-[#07838fce]"
                  >
                    Load More
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ESGReportingSuite;