"use client"

import { useEffect, useState } from "react";
import { CiEdit } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { Accordion } from "@/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { useAlertActions } from '@/context/alert-context';
import Requests from "@/lib/api";
import type { AccordionDemoProps, Question, Section, Topic } from "@/lib/types/index";
import DisplayOptionsDropdown from "../MultiStepForm/DisplayOptionsDropdown";
import { ProgressBar } from "../MultiStepForm/ProgressBar";
import { AccordionItemComponent } from "./AccordionItemComponent";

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
          const report = await Requests.ISSB.getReportById(previousReportid);
          const { sections, id } = report;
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
    try {
      await Requests.ISSB.updateReportStatus(previousReportid!, "Completed");
      setIsAssessmentCompleted(true);
      addAlert({ type: 'success', title: 'Success', description: 'Assessment completed successfully!', duration: 3000 });
    } catch (error) {
      console.error("Error saving assessment:", error);
    }
  };

  const generateAndDownloadFile = async (format: string) => {
    if (!reportId) {
      addAlert({ type: 'error', title: 'Report Error', description: 'Report ID is missing', duration: 3000 });
      return;
    }

    try {
      const generateResponse = await Requests.ISSB.generateReport({
        reportId,
        format: format as 'pdf' | 'docx',
      });

      const generateData = generateResponse;
      const fileData = generateData.report[`${format}_documents`][0];
      const fileId = fileData.id;
      const fileName = fileData.name;

      const blob = await Requests.DocVault.getDocument(fileId);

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
    try {
      const data = await Requests.S1.getAdditionalAssessmentData();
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
      <div className="flex items-center justify-center h-screen">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!currentSection || !currentSection.topics) {
    return <div className="text-center mt-10">No data available</div>;
  }

  return (
    <div className="w-full flex flex-col gap-4 mx-auto">
      <div className="p-6 bg-[#FFFFFF] rounded-lg border-2 border-[#E8E7EA] dark:bg-bg-3 dark:text-white dark:border-[#374151]">
        <div className="flex max-md:flex-col gap-4 items-center justify-between mb-4">
          <div>
            <div className="flex gap-2 items-center">
              <h2 className="font-semibold text-[#272727] dark:text-white ">{framework} Report</h2>
              <CiEdit className="text-primary" />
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
            <DisplayOptionsDropdown
              visibility={visibility}
              onVisibilityChange={handleVisibilityChange}
            />
          </div>
        </div>
        <ProgressBar
          completed={completedCount}
          total={currentSection.topics.length}
        />
      </div>

      <div className="bg-[#FFFFFF] p-6 rounded-lg max-md:text-start border-2 border-[#E8E7EA] dark:bg-bg-3 dark:text-white dark:border-[#374151]">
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
