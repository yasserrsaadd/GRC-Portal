"use client"

import axios from "axios";
import { useEffect, useState } from "react";
import { CiEdit } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { Accordion } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { AccordionDemoProps, Question, Section, Topic } from "@/lib/types/index";
import { ProgressBar } from "../MultiStepForm/ProgressBar";
import { AccordionItemComponent } from "./AccordionItemComponent";
import { useAlertActions } from '@/context/alert-context';

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const S1_API_URL = process.env.NEXT_PUBLIC_S1_URL || process.env.NEXT_PUBLIC_API_BASE_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

export default function AccordionDemo({ previousReportid, framework }: AccordionDemoProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number>(0);
  const [allMarkedComplete, setAllMarkedComplete] = useState<boolean>(false);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [reportId, setReportId] = useState<string | null>(null);
  const [isAssessmentCompleted, setIsAssessmentCompleted] = useState<boolean>(false);
  const [detailsData, setDetailsData] = useState<any>(null);
  const { addAlert } = useAlertActions();
  const [visibility, setVisibility] = useState({
    details: true,
    evidence: true,
    framework: true,
    remarks: true,
    performance: true,
    qualityAssurance: true,
  });

  useEffect(() => {
    const fetchDataAndDetails = async () => {
      if (previousReportid) {
        try {
          const { data: { report: { sections, id } } } = await axios.get(`${ISSB_API_URL}/api/v1/reports/${previousReportid}`,
            {
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${AUTH_TOKEN}`,
              },
            }
          );
          setSections(sections);
          setReportId(id || previousReportid);
          setLoading(false);
        } catch (error) {
          console.error("Error fetching assessment data:", error);
          addAlert({ type: 'error', title: 'Data Fetch Error', description: `Failed to fetch assessment data: ${error || 'Unknown error'}`, duration: 3000 });
          setLoading(false);
        }
      }
      detailsSection();
    };

    fetchDataAndDetails();
  }, [previousReportid]);

  const currentSection = sections[currentSectionIndex];

  const completedCount =
    currentSection?.topics?.reduce((count: number, topic: Topic) => {
      const isTopicComplete = (topic.disclosures || []).every((question: Question) =>
        question.disclosure_text?.trim()
      );
      return count + (isTopicComplete ? 1 : 0);
    }, 0) || 0;

  useEffect(() => {
    if (sections.length > 0) {
      const allCompleteInCurrentSection =
        currentSection?.topics?.every((subsection) =>
          (subsection.disclosures || []).every((question: Question) =>
            question.disclosure_text?.trim()
          )
        ) ?? false;
      setAllMarkedComplete(allCompleteInCurrentSection);
    }
  }, [currentSection, currentSectionIndex, sections]);

  const saveAssessment = async () => {
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }

    try {
      await axios.patch(`${ISSB_API_URL}/api/v1/reports/${previousReportid}`, { status: "Completed" },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AUTH_TOKEN}`,
          },
        });
      setIsAssessmentCompleted(true);
      addAlert({ type: 'success', title: 'Success', description: 'Assessment completed successfully!', duration: 3000 });
    } catch (error) {
      console.error("Error saving assessment:", error);
    }
  };

  const generateAndDownloadFile = async (format: string) => {
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }

    try {
      if (!ISSB_API_URL) {
        throw new Error("NEXT_PUBLIC_ISSB_URL is not configured");
      }

      const generateEndpoint = `${ISSB_API_URL}/api/v1/reports/${reportId}/generate-${format}`;
      const DOCVAULT_API_URL = process.env.NEXT_PUBLIC_DOCVAULT_URL || ISSB_API_URL;

      const generateResponse = await axios.post(
        generateEndpoint,
        { format },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AUTH_TOKEN}`,
          },
        }
      );

      const generateData = generateResponse.data;
      const fileData = generateData.report[`${format}_documents`][0];
      const fileId = fileData.id;
      const fileName = fileData.name;

      const downloadResponse = await axios.get(
        `${DOCVAULT_API_URL}/files/${fileId}/download`,
        {
          responseType: 'blob',
          headers: {
            'Authorization': `Bearer ${AUTH_TOKEN}`,
          },
        }
      );

      const blob = downloadResponse.data;
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (error: any) {
      console.error(
        `Error generating or downloading ${format.toUpperCase()}:`,
        error
      );
      addAlert({
        type: 'error', title: 'Authorization Error', description: `Failed to generate or download ${format.toUpperCase()}: ${error.message || 'Unknown error'
          }`, duration: 3000
      });
    }
  };

  const detailsSection = async () => {
    const token = AUTH_TOKEN;
    if (!token) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }
    try {
      if (!S1_API_URL) {
        console.warn("S1_API_URL is not configured, skipping details fetch");
        return;
      }

      const response = await axios.get(
        `${S1_API_URL}/get_additional_assessment_data`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            assessmentName: "Double Materiality",
            toolName: "Double Materiality Assessment",
          },
        }
      );

      const data = response.data;

      setDetailsData(data);
    } catch (error: any) {
      addAlert({ type: 'error', title: 'Data Fetch Error', description: `Failed to fetch details data: ${error.message || 'Unknown error'}`, duration: 3000 });
    }
  };

  const handleVisibilityChange = (section: keyof typeof visibility) => {
    setVisibility((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!currentSection || !currentSection.topics) {
    return <div className="text-center mt-10">No data available</div>;
  }

  return (
    <div className="w-full flex flex-col gap-4 mx-auto">
      <div className="p-6 bg-[#FFFFFF] rounded-lg border-2 border-[#E8E7EA] dark:bg-[#282828] dark:text-white dark:border-gray-700">
        <div className="flex max-md:flex-col gap-4 items-center justify-between mb-4">
          <div>
            <div className="flex gap-2 items-center">
              <h2 className="font-semibold text-[#272727] dark:text-white ">{framework} Report</h2>
              <CiEdit className="text-[#07838F]" />
            </div>
            <div className="text-[#939393] font-semibold dark:text-white ">
              Section {currentSectionIndex + 1} of {sections.length}
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger
                disabled={!reportId}
                className={`${reportId
                  ? "bg-[#07838F] hover:bg-[#07838fce]"
                  : "bg-[#616161] cursor-not-allowed"
                  } text-white px-4 py-2 rounded-md flex items-center gap-2`}>
                Generate Report <IoIosArrowDown className="ml-2" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  onClick={() => generateAndDownloadFile("pdf")}
                  className="text-[#616161] hover:bg-gray-100 font-semibold"
                >
                  Generate as PDF
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => generateAndDownloadFile("docx")}
                  className="text-[#616161] hover:bg-gray-100 font-semibold"
                >
                  Generate as DOCX
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="bg-[#07838F] hover:bg-[#07838fce] text-white px-2 py-2 rounded-md flex items-center gap-2">
                <IoSettingsOutline className="text-xl text-white" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Display Options</DropdownMenuLabel>
                <DropdownMenuItem
                  className="flex items-center space-x-2 cursor-pointer"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={visibility.details}
                    onCheckedChange={() => handleVisibilityChange("details")}
                    id="details"
                  />
                  <label htmlFor="details" className="cursor-pointer">Show details</label>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 cursor-pointer"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={visibility.framework}
                    onCheckedChange={() => handleVisibilityChange("framework")}
                    id="framework"
                  />
                  <label htmlFor="framework" className="cursor-pointer">Show framework requirements</label>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 cursor-pointer"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={visibility.remarks}
                    onCheckedChange={() => handleVisibilityChange("remarks")}
                    id="remarks"
                  />
                  <label htmlFor="remarks" className="cursor-pointer">Show remarks</label>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 cursor-pointer"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={visibility.evidence}
                    onCheckedChange={() => handleVisibilityChange("evidence")}
                    id="evidence"
                  />
                  <label htmlFor="evidence" className="cursor-pointer">Show evidence</label>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 cursor-pointer"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={visibility.performance}
                    onCheckedChange={() => handleVisibilityChange("performance")}
                    id="performance"
                  />
                  <label htmlFor="performance" className="cursor-pointer">Show performance</label>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 cursor-pointer"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={visibility.qualityAssurance}
                    onCheckedChange={() => handleVisibilityChange("qualityAssurance")}
                    id="quality"
                  />
                  <label htmlFor="quality" className="cursor-pointer">Show quality assurance</label>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <ProgressBar
          completed={completedCount}
          total={currentSection.topics.length}
        />
      </div>

      <div className="bg-[#FFFFFF] p-6 rounded-l max-md:text-start border-2 border-[#E8E7EA] dark:bg-[#282828] dark:text-white dark:border-gray-700">
        <div className="mb-4">
          <h1 className="text-2xl md:text-center font-bold flex items-center gap-2 justify-center dark:text-white">
            {currentSection.title}
          </h1>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {currentSection.topics.map((topic) => (
            <AccordionItemComponent
              key={topic.index}
              value={topic.index}
              title={topic.title}
              subtitle={topic.description}
              titleID={topic.index}
              questions={topic.disclosures || []}
              setSections={setSections}
              visibility={visibility}
              detailsData={detailsData}
              topicId={topic.id}
              topicReviewers={topic.reviewers}
              topicDueDate={topic.due_date}
              double_materiality_uid={topic.double_materiality_uid}
              topicComments={topic.comments}
              quantitative_metrics={topic.quantitative_metrics}
              qualitative_metrics={topic.qualitative_metrics}
              quality_assurance={topic.quality_assurance}
              framework_requirements={topic.framework_requirements}
              xbrl_tags={topic.xbrl_tags}
              previousReportid={previousReportid}
              evidences={topic.evidences}
            />
          ))}
        </Accordion>

        <div className="flex max-md:flex-col justify-between items-center mt-6 gap-2 flex-wrap ">
          <button
            onClick={() => {
              if (currentSectionIndex === 0) {
                return;
              } else {
                setCurrentSectionIndex((prev) => Math.max(0, prev - 1));
              }
            }}
            className={`${currentSectionIndex === 0
              ? "bg-gray-300"
              : "bg-[#07838F] hover:bg-[#07838fce]"
              } px-6 py-1 md:w-40 w-full rounded cursor-pointer font-semibold `}
          >
            Previous
          </button>

          <div className="flex max-md:w-full flex-col md:flex-row gap-2 md:gap-4">
            <button
              disabled={
                isAssessmentCompleted ||
                (currentSectionIndex === sections.length - 1 &&
                  !allMarkedComplete)
              }
              onClick={() => {
                if (currentSectionIndex < sections.length - 1) {
                  setCurrentSectionIndex((prev) => prev + 1);
                } else {
                  saveAssessment();
                }
              }}
              className={`${isAssessmentCompleted ||
                (currentSectionIndex === sections.length - 1 &&
                  !allMarkedComplete)
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-[#07838f] hover:bg-[#07848fab]"
                } px-6 md:w-40 w-full py-1 rounded cursor-pointer font-semibold`}
            >
              {currentSectionIndex === sections.length - 1 ? "Save" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
