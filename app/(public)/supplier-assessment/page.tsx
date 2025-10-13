'use client'
import axios from 'axios';
import { LucideFileText } from 'lucide-react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import React, { Suspense, useEffect, useState } from 'react'
import { FaRegFileAlt } from 'react-icons/fa';
import { IoIosArrowRoundForward } from 'react-icons/io';
import { IoEyeOutline } from 'react-icons/io5';
import { PiSpinner } from 'react-icons/pi';
import DeleteAndConfirmBtnsWithIcon from '@/app/(hub)/grc/sustainable-supply-chain/assessment/_components/DeleteAndConfirmBtnsWithIcon';
import SupplyChainAssessmentEvidence from '@/app/(hub)/grc/sustainable-supply-chain/assessment/_components/SupplyChainAssessmentEvidence';
import { NEXT_PUBLIC_API_KEY, NEXT_PUBLIC_API_TOKEN } from '@/app/(hub)/grc/sustainable-supply-chain/components/InternalForm';

interface AssessmentComment {
  id: string;
  type: string; // e.g., "Internal", "Supplier", "Improvement Action", etc.
  text: string;
  created_at: string; // ISO date string
  createdBy: string; // user name or id
  // Add other fields as needed, e.g., updatedAt, attachments, etc.
}

interface AssessmentEvidence {
  id: number;
  name: string;
  category: string;
  url: string;
  // Add other fields as needed
}


interface AssessmentQuestion {
  id: string;
  text: string;
  options: string[];
  answer?: number;
  criteria: string[]
  required_evidences: string[]
  comments: AssessmentComment[]
  optionsDescriptions?: string[]; // Added this property that was referenced in the JSX
  // Add other fields as needed
  evidences: AssessmentEvidence[]
}

interface AssessmentData {
  id: string;
  type: string;
  framework: string;
  supplier: {
    name: string;
    sector: string;
    size: string;
    location: string;
    relationship: string;
    email?: string;
    // Add other supplier fields as needed
  };
  questions: AssessmentQuestion[];
  status: string;
  score?: number;
  progress?: number;
  // Add other fields as needed
}


const SupplierAssessment = () => {
  // Get the assessmentId value from the query string (?assessmentId=...)


  const searchParams = useSearchParams();
  const assessmentId = searchParams.get("assessmentId") || '';

  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);


  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);

  const [internalNotes, setInternalNotes] = useState("");
  const [improvementNotes, setImprovementNotes] = useState("");

  const [currentPage, setCurrentPage] = useState(0);


  const totalQuestions = assessmentData?.questions.length ?? 0;
  const currentQuestion = assessmentData?.questions[currentPage];


  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalQuestions - 1 ? prev + 1 : prev));
  };

  const getAssessmentDataById = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${NEXT_PUBLIC_API_KEY}/assessments/supplier/${assessmentId}`
      );
      setAssessmentData(response.data.assessment);
    } catch (error) {

    } finally {
      setLoading(false);
    }
  };

  const answerQuestion = async (question: AssessmentQuestion, optionIndex: number) => {
    try {
      setSubmitLoading(true);
      await axios.put(
        `${NEXT_PUBLIC_API_KEY}/questions/supplier/${question.id}/answer`,
        {
          answer: optionIndex + 1,
        }
      );
      setInternalNotes("");
      setImprovementNotes("");
      //   notifyMsg("Answer submitted successfully");
      getAssessmentDataById();
    } catch (error) {
      //   notifyMsg(
      //     error.response?.data?.message || "Failed to submit answer",
      //     "red"
      //   );
    } finally {
      setSubmitLoading(false);
      // Move to the next question after submitting the answer
    }
  };

  //   INTERNAL: "Internal",
  //   SUPPLIER: "Supplier",
  //   IMPROVEMENT_ACTION: "Improvement Action",
  const addComments = async (notType: string) => {
    if (currentQuestion) {
      try {
        setSubmitLoading(true);
        await axios.post(`/comments/supplier`, {
          type: "Supplier",
          text:
            notType == "Internal" || notType == "Supplier"
              ? internalNotes
              : improvementNotes,
          question_id: currentQuestion.id,
        });
        setInternalNotes("");
        setImprovementNotes("");
        getAssessmentDataById();
      } catch (error) {

      } finally {
        setSubmitLoading(false);
        // Move to the next question after submitting the answer
      }

    }
  };

  // Evidence delete states and function for evidence deletion
  const [isDelete, setIsDelete] = useState(false);
  const [isDeleteLoad, setIsDeleteLoad] = useState(false);

  const handleDelete = async (commentId: string) => {
    setIsDeleteLoad(true);
    try {
      await axios.delete(
        `/comments/supplier/${commentId}`
      );

      setIsDelete(false);
      getAssessmentDataById();
    } catch (error) {

    } finally {
      setIsDeleteLoad(false);
    }
  };

  useEffect(() => {
    getAssessmentDataById();
  }, []);

  if (!currentQuestion) {
    return <div>Current question not available</div>

  } else {
    return (
      <div className='p-4'>
        <h4>
          Supplier Assessment Page
        </h4>
        {assessmentData != null && (
          <div className="bg-white border-2 rounded-xl p-3">
            <div className="flex items-center w-full gap-2">
              <span
                className="w-full h-4 bg-primary-muted rounded-md overflow-hidden relative block"
                style={{ minWidth: 100 }}
              >
                <span
                  className="absolute left-0 top-0 h-full bg-primary rounded-md transition-all duration-300"
                  style={{
                    width: `${((currentPage + 1) / totalQuestions) * 100}%`,
                    minWidth: 8,
                  }}
                ></span>
              </span>
              <h4>
                {currentPage + 1} / {totalQuestions} Steps
              </h4>
            </div>

            {/* <AiButton title={"Create Assessment"} /> */}
            <div className="bg-secondary-primary-lite flex items-center gap-2 p-2 rounded-xl text-primary w-fit">
              <LucideFileText /> Question {currentPage + 1} of {totalQuestions}
            </div>

            {
              <div className="mt-9">
                <h5 className="text-2xl font-semibold mb-4">
                  {currentQuestion.text}
                </h5>

                <p>
                  <b>Assessment Criteria : </b>{" "}
                  {currentQuestion.criteria.join(", ")}
                </p>

                <div className="relative flex flex-col gap-3 mt-6 border-2 p-5 rounded-xl bg-white">
                  {submitLoading && (
                    <div className="flex bg-secondary-primary-lite dark:bg-secondary-primary-lite/20 justify-center items-center p-2 rounded-lg mt-4 w-full h-full absolute inset-0 z-10">
                      <PiSpinner className='animate-spin' />
                    </div>
                  )}
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      disabled={submitLoading}
                      key={idx}
                      type="button"
                      onClick={() => answerQuestion(currentQuestion, idx)}
                      className={`
                        text-left w-full rounded-lg border px-4 py-3 transition ${submitLoading ? "cursor-not-allowed bg-gray-400" : ""
                        }
                        ${currentQuestion?.answer === idx + 1
                          ? "bg-primary-muted/20 border-primary shadow-[0_0_0_2px_var(--primary-muted)]"
                          : "bg-white border-gray-200 hover:border-primary"
                        }
                        flex flex-col focus:outline-none
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`
                            w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center mr-2
                            ${currentQuestion?.answer === idx + 1
                              ? "border-primary bg-primary"
                              : "border-gray-300 bg-white"
                            }
                          `}
                        >
                          {currentQuestion?.answer === idx + 1 && (
                            <span className="block w-2 h-2 rounded-full bg-white" />
                          )}
                        </span>
                        <span className="font-medium text-base text-text">
                          {option}
                        </span>
                      </div>
                      {/* Option description, if available */}
                      {currentQuestion.optionsDescriptions &&
                        currentQuestion.optionsDescriptions[idx] && (
                          <span className="ml-6 text-sm text-gray-500">
                            {currentQuestion.optionsDescriptions[idx]}
                          </span>
                        )}
                    </button>
                  ))}
                </div>

                {/* Evidence Required Section */}
                <SupplyChainAssessmentEvidence
                  assessmentType="supplier"
                  storedEvidence={currentQuestion.evidences}
                  currentQuestion={currentQuestion}
                  refetchAssessment={getAssessmentDataById}
                  framework={assessmentData.framework}
                />

                <div className="mt-8  border-2 p-5 rounded-xl bg-white">
                  <div className="mb-6">
                    <label
                      className="block font-medium text-gray-900 mb-1"
                      htmlFor="internal-notes"
                    >
                      Supplier Assessment Notes
                    </label>
                    <textarea
                      value={internalNotes}
                      onChange={(e) => setInternalNotes(e.target.value)}
                      id="internal-notes"
                      className="w-full border rounded px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Supplier notes about this assessment"
                      rows={2}
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      For internal use only - not shared with supplier
                    </div>
                    <button
                      type="button"
                      className="mt-2 px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
                      onClick={() => addComments("Internal")}
                      disabled={internalNotes.length < 3 || submitLoading}
                    >
                      {submitLoading ? "Saving..." : "Save Internal Assessment Notes"}
                    </button>
                  </div>

                  <hr />

                  <div className="my-4">
                    <label
                      className="block font-medium text-gray-900 mb-1"
                      htmlFor="improvement-actions"
                    >
                      Improvement Actions/Next Steps
                    </label>
                    <textarea
                      value={improvementNotes}
                      onChange={(e) => setImprovementNotes(e.target.value)}
                      id="improvement-actions"
                      className="w-full border rounded px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Planned improvements, timeline, responsible person..."
                      rows={2}
                    />
                  </div>

                  <button
                    type="button"
                    className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300"
                    onClick={() => addComments("Improvement Action")}
                    disabled={improvementNotes.length < 3 || submitLoading}
                  >
                    {submitLoading ? "Saving..." : "Save Improvement"}
                  </button>
                </div>

                <div className="mt-8  border-2 p-5 rounded-xl bg-white">
                  <h3>
                    View Comment History ({currentQuestion.comments.length}{" "}
                    previous comments)
                  </h3>
                  {currentQuestion.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="my-6 rounded-l flex items-stretch border-b-2"
                    >
                      <div className="bg-blue-500 w-2 rounded-l h-auto min-h-[40px]"></div>
                      <div className="flex-1 pl-3 py-1">
                        <h3 className="font-semibold">{comment.type} Notes</h3>
                        <h3 className="font-semibold">{comment.text}</h3>
                        <h3>{new Date(comment.created_at).toLocaleString()}</h3>
                      </div>
                      <DeleteAndConfirmBtnsWithIcon
                        handleDelete={() => handleDelete(comment.id)}
                        isDeleteOpen={isDelete}
                        isDeleting={isDeleteLoad}
                        setIsDeleteOpen={setIsDelete}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-4">
                  <button
                    onClick={handlePrev}
                    disabled={currentPage === 0}
                    className="px-4 py-2 rounded"
                  >
                    Previous
                  </button>

                  <h3>
                    {currentPage + 1} / {totalQuestions}
                  </h3>
                  <button
                    onClick={handleNext}
                    disabled={currentPage === totalQuestions - 1}
                    className="px-4 py-2 rounded"
                  >
                    Next
                  </button>
                </div>
              </div>
            }
          </div>
        )}
      </div>
    )
  }
}

// Wrapper component with Suspense boundary
const SupplierAssessmentPage = () => {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <PiSpinner className="animate-spin text-4xl text-primary" />
      </div>
    }>
      <SupplierAssessment />
    </Suspense>
  )
}

export default SupplierAssessmentPage