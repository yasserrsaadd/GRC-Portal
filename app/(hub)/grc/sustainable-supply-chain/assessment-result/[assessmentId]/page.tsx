'use client'
import { BsDownload } from "react-icons/bs";
import { FaCheckCircle, FaRegClock, FaSpinner } from "react-icons/fa";
import { GoPlus } from "react-icons/go";
import { IoShareSocialSharp } from "react-icons/io5";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { NEXT_PUBLIC_API_KEY, NEXT_PUBLIC_API_TOKEN } from "../../components/InternalForm";

interface CategoryScore {
  category: string;
  score: number;
}


interface AssessmentData {
  score?: number;
  category_scores?: CategoryScore[];
  score_text?: string;
  progress?: number;
  // Add any other fields as needed based on your API response
  // [key: string]: any;
}


const AssessmentResults = () => {
  // extract the query called assessmentType from url
  // Use Next.js app router's useSearchParams hook
  const searchParams = useSearchParams();
  const assessmentType = searchParams.get("assessmentType");
  console.log("🚀 ~ AssessmentResults ~ assessmentType:", assessmentType);
  const [loading, setLoading] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({});

  const params = useParams();
  const assessmentId = params?.assessmentId as string || '';

  const { score, category_scores, score_text, progress } = assessmentData || {};

  const getAssessmentDataById = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${NEXT_PUBLIC_API_KEY}/assessments/${assessmentId}`,
        {
          headers: {
            Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}`
          }
        }
      );
      setAssessmentData(response.data.assessment);
    } catch (error) {
        alert( "Failed to fetch assessment data");
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${NEXT_PUBLIC_API_KEY}/reports/${assessmentId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}`
          }
        }
      );
      // setReportUrl(response.data.url)
      const link = document.createElement("a");
      link.href = response.data.url;
      link.setAttribute("download", "Assessment Report.pdf");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert("Report generated successfully");
    } catch (error) {
      
    } finally {
      setLoading(false);
    }
  };

  const generateAndShare = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${NEXT_PUBLIC_API_KEY}/reports/${assessmentId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}`
          }
        }
      );
      await navigator.clipboard.writeText(response.data.url);
    alert("Report link copied to clipboard!");
    } catch (error) {

    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getAssessmentDataById();
  }, []);
  return (
    <div>
      {loading && (
        <div className="full-center fixed inset-0 w-full h-full">
          <div className="w-[200px] full-center h-[200px] rounded-full bg-secondary-primary-lite">
            <FaSpinner className="animate-spin"/>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 p-4">
        {/* Overall Score Card */}
        <div className="flex-1 flex flex-col items-center bg-white dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 p-6 justcify-center">
          <h3 className="text-gray-500 dark:text-gray-300 text-xl font-medium">
            Overall Score
          </h3>
          <div className="mt-2 flex items-center justcify-center font-medium text-xl text-primary dark:text-primary-light">
            <span className="ml-1 text-primary dark:text-primary-light">
              {score || 0}
            </span>
            {/* <span className="ml-1 text-primary">/5.0</span> */}
          </div>
        </div>

        {/* Risk Level Card */}
        <div className="flex-1 flex flex-col items-center bg-white dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-gray-500 dark:text-gray-300 text-xl font-medium">
            Risk Level
          </h3>
          <div className="mt-2">
            {score_text}
          </div>
        </div>

        {/* Assessment Complete Card */}
        <div className="flex-1 flex flex-col items-center bg-white dark:bg-gray-900 rounded-lg border-2 border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-gray-500 dark:text-gray-300 text-xl font-medium">
            Assessment Complete
          </h3>
          <div className="mt-1">
            <span className="text-xl font-medium text-primary dark:text-primary-light mt-2 block">
              {progress || 0}%
            </span>
          </div>
        </div>
      </div>

      <div className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl m-4 p-3">
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Category Breakdown
        </h3>
        {category_scores?.map((item, index:number) => (
          <div key={index}>
            <div className="grid grid-cols-4 my-3">
              <h4 className="col-span-3 font-semibold text-lg text-gray-800 dark:text-gray-200">
                {" "}
                {item.category}{" "}
              </h4>
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  {item.score}
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  {item.score}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl m-4 p-3">
        <div className="flex gap-3">
          <svg
            width="29"
            height="29"
            viewBox="0 0 29 29"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.67513 2.88188C7.9488 3.35733 6.23428 3.87465 4.53307 4.43338C4.37761 4.48351 4.23941 4.5764 4.13427 4.70141C4.02914 4.82642 3.96132 4.9785 3.93857 5.14025C2.93445 12.6748 5.25445 18.1721 8.02213 21.7935C9.19343 23.3425 10.5907 24.7069 12.1673 25.8408C12.7944 26.2831 13.3491 26.6021 13.7859 26.8069C14.0034 26.9096 14.1804 26.9809 14.3169 27.0208C14.3771 27.039 14.4382 27.0541 14.5 27.0661C14.5612 27.0541 14.6217 27.039 14.6813 27.0208C14.819 26.9797 14.9966 26.9084 15.2141 26.8069C15.6491 26.6021 16.2056 26.2812 16.8327 25.8408C18.4093 24.7069 19.8066 23.3425 20.9779 21.7935C23.7456 18.1739 26.0656 12.6748 25.0614 5.14025C25.0387 4.9785 24.9709 4.82642 24.8657 4.70141C24.7606 4.5764 24.6224 4.48351 24.4669 4.43338C23.287 4.04731 21.2951 3.41838 19.3249 2.88369C17.313 2.33812 15.4624 1.93394 14.5 1.93394C13.5394 1.93394 11.687 2.33631 9.67513 2.88188ZM9.19301 1.015C11.1596 0.480313 13.2494 0 14.5 0C15.7506 0 17.8404 0.480313 19.807 1.015C21.8189 1.55875 23.8471 2.20219 25.0397 2.59187C25.5383 2.75654 25.9804 3.05853 26.3151 3.46315C26.6498 3.86776 26.8636 4.35859 26.9319 4.87925C28.0122 12.9938 25.5055 19.0077 22.4641 22.9861C21.1739 24.6876 19.6362 26.1862 17.9021 27.4322C17.3031 27.8644 16.6675 28.2434 16.0026 28.565C15.4951 28.8043 14.9495 29 14.5 29C14.0505 29 13.5068 28.8043 12.9974 28.565C12.3325 28.2434 11.6969 27.8644 11.0979 27.4322C9.36384 26.1862 7.8261 24.6876 6.53588 22.9861C3.49451 19.0077 0.987822 12.9938 2.06807 4.87925C2.13638 4.35859 2.35018 3.86776 2.6849 3.46315C3.01962 3.05853 3.46169 2.75654 3.96032 2.59187C5.69172 2.02458 7.43645 1.4988 9.19301 1.015Z"
              fill="#07838F"
            />
          </svg>
          <h3 className="text-xl text-gray-900 dark:text-gray-100">
            AI Risk Analysis
          </h3>
        </div>

        <button
          className="ml-4 px-4 py-2 rounded bg-primary font-semibold dark transition"
          onClick={() => console.log("AI Analysis Triggered")}
        >
          Generate Analysis
        </button>
      </div>

      <div className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl m-4 p-3">
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Key Recommendations
        </h3>
        <div className="flex max-md:flex-col justify-between mt-4 bg-[#07838F1A] dark:bg-[#07838F33] p-4 rounded-lg">
          <div>
            {[
              "Leverage as model supplier for industry best practices",
              "Consider strategic partnership opportunities",
              "Minimal monitoring required with annual reviews",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-[#29919B] dark:text-[#4fd1c5] mb-2 last:mb-0"
              >
                <FaCheckCircle className="text-lg" />
                <span className="text-base text-gray-700 dark:text-gray-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-4 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl m-4 p-3">
        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Next Steps
        </h3>
        {/* Export Report */}

        {assessmentType !== "internal" && (
          <button
            className="w-full flex items-start gap-3 border-2 border-[#2196F3] dark:border-[#60a5fa] rounded-xl p-4 bg-white dark:bg-gray-900 hover:bg-[#F5FAFF] dark:hover:bg-[#1e293b] transition-colors"
            style={{ boxShadow: "0 1px 2px 0 rgba(33,150,243,0.05)" }}
            onClick={generateReport}
          >
            <span className="mt-1 text-[#2196F3] dark:text-[#60a5fa] text-xl">
              <BsDownload />
            </span>
            <div className="text-left">
              <div className="font-semibold text-[#2196F3] dark:text-[#60a5fa] text-base leading-tight">
                Export Report
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Download Comprehensive PDF assessment
              </div>
            </div>
          </button>
        )}

        {/* Share Results */}
        {assessmentType !== "internal" && (
          <button
            className="w-full flex items-start gap-3 border-2 border-[#22C55E] dark:border-[#4ade80] rounded-xl p-4 bg-white dark:bg-gray-900 hover:bg-[#F6FFF9] dark:hover:bg-[#052e16] transition-colors"
            style={{ boxShadow: "0 1px 2px 0 rgba(34,197,94,0.05)" }}
            onClick={generateAndShare}
          >
            <span className="mt-1 text-[#22C55E] dark:text-[#4ade80] text-xl">
              <IoShareSocialSharp />
            </span>
            <div className="text-left">
              <div className="font-semibold text-[#22C55E] dark:text-[#4ade80] text-base leading-tight">
                Share Results
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Share with stakeholders and suppliers
              </div>
            </div>
          </button>
         )}

        {/* Start New Assessment */}
        <Link
          href={`/grc/sustainable-supply-chain`}
          className="w-full flex items-start gap-3 border-2 border-[#D946EF] dark:border-[#e879f9] rounded-xl p-4 bg-white dark:bg-gray-900 hover:bg-[#FFF6FF] dark:hover:bg-[#581c87] transition-colors"
          style={{ boxShadow: "0 1px 2px 0 rgba(217,70,239,0.05)" }}
        >
          <span className="mt-1 text-[#D946EF] dark:text-[#e879f9] text-xl">
            <GoPlus />
          </span>
          <div className="text-left">
            <div className="font-semibold text-[#D946EF] dark:text-[#e879f9] text-base leading-tight">
              Start New Assessment
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              Assess another supplier or framework
            </div>
          </div>
        </Link>
      </div>

      <div className="border-2 border-[#E5E7EB] dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 m-4 p-4">
        <div>
          <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-gray-100">
            Regulatory Timeline
          </h3>
          <p className="text-gray-500 dark:text-gray-300 text-lg mb-3">
            ChainSight Sustainable Procurement compliance deadlines are
            approaching:
          </p>
        </div>
        <ul className="space-y-2 bg-[#07838F1A] dark:bg-[#07838F33] rounded-xl py-3">
          <li className="flex items-start rounded-lg px-4 py-1">
            <span className="mt-0.5 text-[#22B8CF] dark:text-[#67e8f9] text-lg mr-2">
              <FaRegClock />
            </span>
            <span className="text-gray-700 dark:text-gray-300 text-sm">
              <span className="font-semibold">Large companies:</span> 30
              December 2025
            </span>
          </li>
          <li className="flex items-start rounded-lg px-4 py-2">
            <span className="mt-0.5 text-[#22B8CF] dark:text-[#67e8f9] text-lg mr-2">
              <FaRegClock />
            </span>
            <span className="text-gray-700 dark:text-gray-300 text-sm">
              <span className="font-semibold">SMEs:</span> 30 June 2026
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AssessmentResults;
