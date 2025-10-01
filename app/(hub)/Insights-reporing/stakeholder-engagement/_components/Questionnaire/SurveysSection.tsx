"use client"

import { Survey } from "@/lib/types/questionnaire.types";
import Link from "next/link"

interface SurveysSectionProps {
  surveys: Survey[];
}

function SurveysSection({ surveys }: SurveysSectionProps) {
  return (
    <div className="mt-5">
      {surveys.length > 0 &&
        surveys.map((survey) => (
          <Link
            href={`/Insights-reporing/stakeholder-engagement/survey-details/${survey._id}`}
            key={survey._id}
            className="block bg-white dark:bg-[#161616] p-4 rounded-lg shadow-md mb-4 cursor-pointer hover:bg-[#DEEDF0] transition-all duration-200 dark:hover:bg-accent-hover"
          >
            <h3 className="text-lg font-semibold">{survey.title}</h3>
            <p className="text-secondery mt-2">{survey.description}</p>
            <p className="text-secondery mt-2">Target: {survey.target}</p>
            <p className="text-secondery mt-2">
              One Time Response: {survey.oneTimeresponse ? "Yes" : "No"}
            </p>
            <p className="text-secondery mt-2">
              Active: {survey.isActive ? "Yes" : "No"}
            </p>
          </Link>
        ))}
    </div>
  )
}

export default SurveysSection