'use client';
import axios from "axios";
import type React from "react";
import { useState } from "react";
import { NEXT_PUBLIC_API_KEY, NEXT_PUBLIC_API_TOKEN } from "../../components/InternalForm";
import DeleteAndConfirmBtnsWithIcon from "./DeleteAndConfirmBtnsWithIcon";

interface AssessmentEvidence {
  id: number;
  name: string;
  category: string;
  url: string;
  // Add other fields as needed
}

interface SupplyChainAssessmentEvidenceProps {
  storedEvidence: AssessmentEvidence[];
  currentQuestion: {
    id: string;
    required_evidences: string[]
  };
  framework: string;
  refetchAssessment: () => void;
  assessmentType?: string;
}


const SupplyChainAssessmentEvidence: React.FC<SupplyChainAssessmentEvidenceProps> = ({
  storedEvidence,
  currentQuestion,
  framework,
  refetchAssessment,
  assessmentType = 'internal'
}) => {
  console.log("🚀 ~ SupplyChainAssessmentEvidence ~ currentQuestion:", currentQuestion)
  const [submitLoading, setSubmitLoading] = useState(false);

  const [evidenceCategory, setEvidenceCategory] = useState("");
  const [evidenceName, setEvidenceName] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");

  const [evidenceFile, setEvidenceFile] = useState(null);

  const [isDelete, setIsDelete] = useState(false);
  const [isDeleteLoad, setIsDeleteLoad] = useState(false);



  const submitEvidenceFile = async () => {


    // Check if category, name, and url are provided and if url is valid
    if (!evidenceCategory || !evidenceName || !evidenceFile) {
      //   notifyMsg("Please provide evidence category, name, and File.", "red");
      return;
    }

    const fData = new FormData()
    fData.append('category', evidenceCategory);
    fData.append('name', evidenceName);
    fData.append('question_id', currentQuestion.id);
    fData.append('file', evidenceFile[0]);

    const assType = assessmentType == 'internal' ? '/evidences/upload' : '/evidences/supplier/upload'


    try {
      setSubmitLoading(true);
      await axios.post(`${NEXT_PUBLIC_API_KEY}${assType}`, fData, {
        headers: {
          "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}`,
        }
      });
      setEvidenceCategory("");
      setEvidenceName("");
      setEvidenceUrl("");
      setEvidenceFile(null)
      refetchAssessment()
      //   notifyMsg("Evidence submitted successfully");
    } catch (error) {
      //   notifyMsg(
      //     error.response?.data?.message || "Failed to submit evidence",
      //     "red"
      //   );
    } finally {
      setSubmitLoading(false);
    }
  };

  const submitEvidence = async () => {
    const evidenceData = {
      category: evidenceCategory,
      name: evidenceName,
      url: evidenceUrl,
      question_id: currentQuestion.id,
    };

    // Check if category, name, and url are provided and if url is valid
    if (!evidenceCategory || !evidenceName || !evidenceUrl) {
      //   notifyMsg("Please provide evidence category, name, and URL.", "red");
      return;
    }

    const assType = assessmentType == 'internal' ? '/evidences' : '/evidences/supplier'

    try {
      setSubmitLoading(true);
      await axios.post(
        `${NEXT_PUBLIC_API_KEY}${assType}`, evidenceData,
        {
          headers: {
            Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );
      // Handle successful evidence submission
      setEvidenceCategory("");
      setEvidenceName("");
      setEvidenceUrl("");
      refetchAssessment()
      //   notifyMsg("Evidence submitted successfully");
    } catch (error) {
      //   notifyMsg(
      //     error.response?.data?.message || "Failed to submit evidence",
      //     "red"
      //   );
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (evidenceId: number) => {
    setIsDeleteLoad(true);
    const assType = assessmentType == 'internal' ? 'evidences' : 'evidences/supplier'

    try {
      await axios.delete(`${NEXT_PUBLIC_API_KEY}/${assType}/${evidenceId}`,
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      refetchAssessment()
      //   notifyMsg("Evidence deleted successfully!");
    } catch (err) {
      //   notifyMsg("Error deleting evidence. Please try again later.");
      console.error("Delete error:", err);
    } finally {
      setIsDeleteLoad(false);
      setIsDelete(false);
    }
  };

  return (
    <div className="mt-8 border-2 p-5 rounded-xl">
      <div className="font-semibold mb-2 text-base">
        Evidence Required:
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {(currentQuestion.required_evidences || []).map((evidence: string, idx: number) => (
          <button
            onClick={() => setEvidenceCategory(evidence)}
            key={idx}
            className={`${evidenceCategory == evidence
                ? "font-bold"
                : ""
              } px-3 py-1 rounded-md text-sm font-medium border`}
          >
            {evidence}
          </button>
        ))}
      </div>
      <div className="text-sm mb-2">Document Upload</div>

      {
        evidenceFile != null &&

        <button
          onClick={() => setEvidenceFile(null)}
          className="p-1 rounded-xl mt-2"
        >
          Remove
        </button>
      }

      <div className="mt-4">
        <label
          htmlFor={framework + "Evidence Url"}
          className="text-sm mb-1"
        >
          Web Link/URL
        </label>
        <input
          autoComplete="on"
          id={framework + "Evidence Url"}
          name={framework + "Evidence Url"}
          title={framework + "Evidence Url"}
          value={evidenceUrl}
          onChange={(e) => setEvidenceUrl(e.target.value)}
          type="text"
          className="w-full border rounded px-3 py-2 text-sm mb-3"
          placeholder="https://example.com/survey/123456"
        />
        <label
          htmlFor={framework + "Evidence Name"}
          className="text-sm mb-1"
        >
          Evidence Name
        </label>
        <input
          type="text"
          name={framework + "Evidence Name"}
          autoComplete="on"
          title={framework + "Evidence Name"}
          id={framework + "Evidence Name"}
          value={evidenceName}
          onChange={(e) => setEvidenceName(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Brief description of uploaded evidence..."
        />
      </div>
      <button
        type="button"
        disabled={submitLoading}
        onClick={evidenceFile == null ? submitEvidence : submitEvidenceFile}
        className={`mt-4 w-full flex items-center justify-center px-4 py-2 rounded-md font-semibold transition-colors ${submitLoading
            ? "cursor-not-allowed"
            : ""
          }`}
      >
        {submitLoading ? (
          <span className="animate-spin mr-2 h-4 w-4 border-2 border-t-transparent rounded-full"></span>
        ) : null}
        {`Submit ${evidenceFile == null ? 'Evidence' : 'Evidence File'}`}
      </button>

      {/* display evidence list */}
      <div className="mt-4">
        {storedEvidence.length > 0 &&
          storedEvidence.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col gap-3 border-2 my-1 p-2 rounded-xl"
            >
              <div className="flex justify-between">
                <h4>Evidence Name: {ev.name} </h4>
                <DeleteAndConfirmBtnsWithIcon
                  handleDelete={() => handleDelete(ev.id)}
                  isDeleteOpen={isDelete}
                  isDeleting={isDeleteLoad}
                  setIsDeleteOpen={setIsDelete}
                />
              </div>
              <h4>Evidence Category: {ev.category} </h4>
              <h4>Evidence Url: {ev.url} </h4>
            </div>
          ))}
      </div>
    </div>
  );
};

export default SupplyChainAssessmentEvidence;
