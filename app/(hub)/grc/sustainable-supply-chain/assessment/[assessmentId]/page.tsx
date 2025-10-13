'use client';
import axios from 'axios';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { FaRegFileAlt } from 'react-icons/fa';
import { IoIosArrowRoundForward } from 'react-icons/io';
import { IoEyeOutline } from 'react-icons/io5';
import { PiSpinner } from 'react-icons/pi';
import { NEXT_PUBLIC_API_KEY, NEXT_PUBLIC_API_TOKEN } from '../../components/InternalForm';
import DeleteAndConfirmBtnsWithIcon from '../_components/DeleteAndConfirmBtnsWithIcon';
import SupplyChainAssessmentEvidence from '../_components/SupplyChainAssessmentEvidence';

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

const Assessment = () => {
  const params = useParams();
  const assessmentId = params?.assessmentId as string || '';

  const [loading, setLoading] = useState<boolean>(false);
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);

  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);

  const [internalNotes, setInternalNotes] = useState<string>("");
  const [improvementNotes, setImprovementNotes] = useState<string>("");

  const [currentPage, setCurrentPage] = useState<number>(0);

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
      const response = await axios.get(`${NEXT_PUBLIC_API_KEY}/assessments/${assessmentId}`, {
        headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
      });
      setAssessmentData(response.data.assessment as AssessmentData);
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
      ? error.response?.data?.message ||
      error instanceof Error
      : "error occurred";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const answerQuestion = async (question: AssessmentQuestion, optionIndex: number) => {
    try {
      setSubmitLoading(true);
      await axios.put(
        `${NEXT_PUBLIC_API_KEY}/questions/${question.id}/answer`,
        {
          answer: optionIndex + 1,
        },
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      setInternalNotes("");
      setImprovementNotes("");
      alert("Answer submitted successfully");
      getAssessmentDataById();
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
      ? error.response?.data?.message ||
      error instanceof Error
      : "Unknown error occurred";
      alert(errorMessage);

    } finally {
      setSubmitLoading(false);
    }
  };

  //   INTERNAL: "Internal",
  //   SUPPLIER: "Supplier",
  //   IMPROVEMENT_ACTION: "Improvement Action",
  const addComments = async (notType: string) => {
    if(currentQuestion){
      try {
        setSubmitLoading(true);
        await axios.post(
          `${NEXT_PUBLIC_API_KEY}/comments${assessmentData?.type === 'Supplier' ? '/Supplier' : ''}`,
          {
            type: notType,
            text: notType === "Internal" || notType === "Supplier" ? internalNotes : improvementNotes,
            question_id: currentQuestion.id,
          },
          {
            headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
          }
        );
        setInternalNotes("");
        setImprovementNotes("");
        // notifyMsg("comment submitted successfully");
        getAssessmentDataById();
      } catch (error) {
        const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message ||
        error instanceof Error
        : "Unknown error occurred";
        alert(errorMessage);
      } finally {
        setSubmitLoading(false);
      }

    }
  };

  // Evidence delete states and function for evidence deletion
  const [isDelete, setIsDelete] = useState<boolean>(false);
  const [isDeleteLoad, setIsDeleteLoad] = useState<boolean>(false);

  const handleDelete = async (commentId: string) => {
    setIsDeleteLoad(true);
    try {
      await axios.delete(
        `${NEXT_PUBLIC_API_KEY}/comments/${commentId}${assessmentData?.type === 'Supplier' ? '/Supplier' : ''}`,
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      alert("Evidence deleted successfully");
      setIsDelete(false);
      getAssessmentDataById();
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
      ? error.response?.data?.message ||
      error instanceof Error
      : "Unknown error occurred";
      alert(errorMessage);
    } finally {
      setIsDeleteLoad(false);
    }
  };

  useEffect(() => {
    getAssessmentDataById();
  }, []);


  // Show message if current question is not available
  if (!currentQuestion){
    return <div>Current question not available</div>

  }else {

    return (
      <div>
        <h1>Assessment Questions</h1>

        { loading && 
        <PiSpinner className='animate-spin' />}
  
        <div className="border-2 rounded-xl p-3">
          <div className="flex items-center w-full gap-2">
            <div className="flex items-center gap-2 w-full">
              <div className="w-40 h-4 bg-green-200 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    background: 'green',
                    width: `${Math.round(((currentPage + 1) / totalQuestions) * 100)}%`
                  }}
                ></div>
              </div>
              <span className="ml-2 font-semibold text-green-700">
                {Math.round(((currentPage + 1) / totalQuestions) * 100)}%
              </span>
            </div>
            <p>
              {currentPage + 1} / {totalQuestions} Steps
            </p>
          </div>
          {/* <AiButton title={"Create Assessment"} /> */}
          <div className=" flex items-center gap-2 p-2 rounded-xl text-primary w-fit">
            <FaRegFileAlt /> Question {currentPage + 1} of {totalQuestions}
          </div>
  
          <div className="mt-9">
            <h5 className="text-2xl font-semibold mb-4">
              {currentQuestion.text}
            </h5>
  
            <p className="">
              <b>Assessment Criteria : </b>{" "}
              {currentQuestion.criteria.join(", ")}
            </p>
  
            <div className="relative flex flex-col gap-3 mt-6 border-2 p-5 rounded-xl">
              {submitLoading && (
                <div className="flex bg-secondary-primary-lite dark:bg-secondary-primary-lite/20 justify-center items-center p-2 rounded-lg mt-4 w-full h-full absolute inset-0 z-10">
                  loading ...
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
                    text-left w-full rounded-lg border px-4 py-3 transition ${submitLoading
                      ? "cursor-not-allowed bg-gray-400 dark:bg-gray-700"
                      : ""
                    }
                    ${currentQuestion?.answer === idx + 1
                      ? "bg-primary-muted/20 dark:bg-primary-active border-primary shadow-[0_0_0_2px_var(--primary-muted)]"
                      : "bg-white dark:bg-bg-2 border-gray-200 dark:border-gray-700 hover:border-primary"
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
                          : "border-gray-300 dark:border-gray-600 bg-white dark:bg-bg-2"
                        }
                      `}
                    >
                      {currentQuestion?.answer === idx + 1 && (
                        <span className="block w-2 h-2 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="font-medium text-base text-text dark:text-white">
                      {option}
                    </span>
                  </div>
                  {/* Option description, if available */}
                  {currentQuestion.optionsDescriptions &&
                    currentQuestion.optionsDescriptions[idx] && (
                      <span className="ml-6 text-sm text-gray-500 dark:text-gray-400">
                        {currentQuestion.optionsDescriptions[idx]}
                      </span>
                    )}
                </button>
              ))}
            </div>
  
            {/* Evidence Required Section */}
            <SupplyChainAssessmentEvidence
              storedEvidence={currentQuestion.evidences}
              currentQuestion={currentQuestion}
              refetchAssessment={getAssessmentDataById}
              framework={assessmentData.framework}
            />
  
            <div className="mt-8 border-2 p-5 rounded-xl">
              <div className="mb-6">
                <label
                  className="block font-medium mb-1"
                  htmlFor="internal-notes"
                >
                  {assessmentData.type == 'Internal' ? 'Internal' : 'Supplier'} Assessment Notes
                </label>
                <textarea
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  id="internal-notes"
                  className="w-full border rounded px-3 py-2 text-sm focus:outline-none"
                  placeholder={`${assessmentData.type == 'Internal' ? 'Internal notes about this assessment (visible only to your team)....' : 'Supplier notes about this assessment'} `}
                  rows={2}
                />
                <div className="text-xs mt-1">
                  For internal use only - not shared with supplier
                </div>

                <button
                  onClick={() => addComments(assessmentData.type == "Internal" ? "Internal" : "Supplier")}
                  disabled={internalNotes.length < 3 || submitLoading}
                >
                  Save Internal Assessment Notes
                </button>
              </div>
  
              <hr />
  
              <div className="my-4">
                <label
                  className="block font-medium mb-1"
                  htmlFor="improvement-actions"
                >
                  Improvement Actions/Next Steps
                </label>
                <textarea
                  value={improvementNotes}
                  onChange={(e) => setImprovementNotes(e.target.value)}
                  id="improvement-actions"
                  className="w-full border rounded px-3 py-2 text-sm focus:outline-none"
                  placeholder="Planned improvements, timeline, responsible person..."
                  rows={2}
                />
              </div>
              <button
                onClick={() => addComments("Improvement Action")}
                disabled={improvementNotes.length < 3 || submitLoading}
              >
                Save Improvement
              </button>
            </div>
  
            <div className="mt-8 border-2 p-5 rounded-xl">
              <h3>
                View Comment History ({currentQuestion.comments.length}{" "}
                previous comments)
              </h3>
              {currentQuestion.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="my-6 rounded-l flex items-stretch border-b-2"
                >
                  <div className="w-2 rounded-l h-auto min-h-[40px]"></div>
                  <div className="flex-1 pl-3 py-1">
                    <h3 className="font-semibold">{comment.type} Notes</h3>
  
                    <h3 className="font-semibold">
                      {comment.text}
                    </h3>
                    <h3>
                      {new Date(comment.created_at).toLocaleString()}
                    </h3>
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
              <div className="flex gap-3">
                {
                  totalQuestions - 1 === currentPage ?
                    <button
                      // onClick={open}
                      className="px-4 py-2 flex items-center rounded"
                    >
                      Complete Assessment <IoIosArrowRoundForward size={30} className="mt-1" />
                    </button> :
  
                    <button
                      onClick={handleNext}
                      disabled={currentPage === totalQuestions - 1}
                      className="px-4 py-2 rounded"
                    >
                      Next
                    </button>
                }
  
                <Link href={`/grc/sustainable-supply-chain/assessment-result/${assessmentId}?assessmentType=${assessmentData.type}`} className="flex border-2 rounded-lg py-2 px-2 items-center">
                  <IoEyeOutline />
                  View Result
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

}

export default Assessment