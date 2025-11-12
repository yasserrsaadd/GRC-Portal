"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AssessmentGuidIcon } from "@/public/assets/ImageSVG";

const MaterialityGuide = () => {
  const priorityLevels = [
    { singleRange: "≥ 160", doubleRange: "≥ 240", level: "Top Priority" },
    { singleRange: "120 – 159", doubleRange: "180 – 239", level: "High Priority" },
    { singleRange: "80 – 119", doubleRange: "120 – 179", level: "Medium Priority" },
    { singleRange: "< 80", doubleRange: "< 120", level: "Low Priority" },
  ];

  const features = [
    "Click topics in the list to select them for assessment",
    "Filter topics by category (Environmental, Social, Governance, Economic)",
    "View selected topics in both matrix and table format",
    "Export selected topics to Excel using the Export button",
  ];

  const bestPractices = [
    "Review your double materiality assessment regularly",
    "Involve diverse stakeholders in the assessment process",
    "Use the matrix to inform strategic decision-making and sustainability reporting",
    "Focus resources on high and top priority topics",
    "Compare results against industry benchmarks",
  ];

  const colorCodes = [
    { color: "bg-orange-400", label: "Social" },
    { color: "bg-green-500", label: "Environmental" },
    { color: "bg-blue-500", label: "Governance" },
    { color: "bg-yellow-400", label: "Economic" },
  ];

  return (
    <div className="flex justify-start my-5">
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="text-[#07838F] flex gap-3 bg-[#07838F1A] rounded-full underline font-semibold hover:bg-[#07838F1A]/80"
          >
            <AssessmentGuidIcon /> Assessment guide
          </Button>
        </DialogTrigger>
        
        <DialogContent className="max-w-[90vw] w-[75vw] min-w-[1140px] max-h-[90vh] overflow-y-auto bg-white dark:bg-[#282828] dark:text-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold text-gray-800 dark:text-gray-500 mb-6">
                Double Materiality Assessment User Guide
              </DialogTitle>
            </DialogHeader>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-500 mb-4">Overview</h2>
              <p className="text-gray-600 dark:text-gray-500 mb-4">
                The Materiality Assessment tool helps organisations identify and prioritize sustainability topics
                based on their impact on the business and importance to stakeholders. This guide explains how to use
                the Double Materiality Assessment tool effectively.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-500 mb-4">Getting Started</h2>
              <h3 className="text-lg font-medium text-gray-700 dark:text-gray-500 mb-3">Understanding the Matrix</h3>
              <p className="text-gray-600 dark:text-gray-500 mb-4">
                The Double Materiality Assessment is presented as an interactive matrix where each topic receives
                assessment <strong>scores from 0 to 100</strong>:
              </p>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-500 mb-4">
                <li className="mb-1"><strong>X-axis:</strong> Impact on Environment, Social and Governance (Low to High)</li>
                <li className="mb-1"><strong>Y-axis:</strong> Impact on Business (Low to High)</li>
                <li className="mb-1"><strong>Colour coding:</strong> Topics are represented by coloured dots based on category:</li>
              </ul>

              <div className="flex flex-col gap-3 mb-6">
                {colorCodes.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${item.color} mr-2`} />
                    <span className="text-gray-600 dark:text-gray-500">{item.label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-500 mb-4">Priority Calculation Table</h2>
              <table className="w-full border-collapse mb-6 text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-3 text-left text-gray-700 dark:text-gray-500">
                      Total Score Range - Single Materiality
                    </th>
                    <th className="border border-gray-300 p-3 text-left text-gray-700 dark:text-gray-500">
                      Total Score Range - Double Materiality
                    </th>
                    <th className="border border-gray-300 p-3 text-left text-gray-700 dark:text-gray-500">
                      Priority Level
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {priorityLevels.map((item, index) => (
                    <tr key={index}>
                      <td className="border border-gray-300 p-3 text-gray-600 dark:text-gray-500">{item.singleRange}</td>
                      <td className="border border-gray-300 p-3 text-gray-600 dark:text-gray-500">{item.doubleRange}</td>
                      <td className="border border-gray-300 p-3 font-medium text-gray-700 dark:text-gray-500">{item.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-500 mb-4">Key Features</h2>
              <h3 className="text-lg font-medium text-gray-700 dark:text-gray-500 mb-3">Topic Management</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-500 mb-4">
                {features.map((item, index) => (
                  <li key={index} className="mb-1">{item}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-500 mb-4">Best Practices</h2>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-500">
                {bestPractices.map((item, index) => (
                  <li key={index} className="mb-1">{item}</li>
                ))}
              </ul>
            </section>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MaterialityGuide;
