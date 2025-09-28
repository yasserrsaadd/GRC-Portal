import { useState, useEffect } from "react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useAlertActions } from '@/context/alert-context';
import { QualityAssuranceProps } from "@/lib/types/index";


const DATA_SOURCE_OPTIONS = [
  "Industry average",
  "Third-party provided",
  "Estimated/calculated",
  "Direct measurement",
];

const VERIFICATION_OPTIONS = [
  "Not verified",
  "Internally verified",
  "Third-party verified",
];

const METHODOLOGY_OPTIONS = [
  "No methodology",
  "Company-specific methodology",
  "Mixed methodology",
  "Industry-specific methodology",
  "Standard methodology",
];

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;


const QualityAssurance = ({ topicId, quality_assurance }: QualityAssuranceProps) => {
  const [dataSource, setDataSource] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("");
  const [calculationMethodology, setCalculationMethodology] = useState("");
  const [dataQualityScore, setDataQualityScore] = useState("");
  const { addAlert } = useAlertActions();

  useEffect(() => {
    if (quality_assurance) {
      setDataSource(quality_assurance.data_source || "");
      setVerificationStatus(quality_assurance.verification || "");
      setCalculationMethodology(quality_assurance.methodology_type || "");
      setDataQualityScore(
        quality_assurance.quality_label && quality_assurance.quality_score != null
          ? `${quality_assurance.quality_label} (${quality_assurance.quality_score})`
          : "N/A"
      );
    }
  }, [quality_assurance]);

  type QualityAssuranceField = 'data_source' | 'verification' | 'methodology_type';

  interface QualityAssurancePayload {
    [key: string]: string;
  }

  interface QualityAssuranceResponse {
    topic: {
      quality_assurance: {
        data_source?: string;
        verification?: string;
        methodology_type?: string;
        quality_label?: string;
        quality_score?: number;
      };
    };
  }

  const updateDataQuality = async (
    field: QualityAssuranceField,
    value: string,
    currentValue?: string
  ): Promise<void> => {
    if (value === currentValue) {
      return;
    }

    const payload: QualityAssurancePayload = { [field]: value };
    try {
      const response = await axios.patch<QualityAssuranceResponse>(`${ISSB_API_URL}/api/v1/topics/${topicId}/quality-assurance`, payload, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      // if (!response.ok) {
      //   throw new Error(`Failed to update data quality: ${response.statusText}`);
      // }
      const data = response.data;


      setDataSource(field === "data_source" ? value : (data.topic.quality_assurance.data_source || dataSource));
      setVerificationStatus(field === "verification" ? value : (data.topic.quality_assurance.verification || verificationStatus));
      setCalculationMethodology(field === "methodology_type" ? value : (data.topic.quality_assurance.methodology_type || calculationMethodology));

      const newLabel = data.topic.quality_assurance.quality_label || "Unknown";
      const newScore = data.topic.quality_assurance.quality_score != null ? data.topic.quality_assurance.quality_score : "N/A";
      setDataQualityScore(`${newLabel} (${newScore})`);


    } catch (error) {
      console.error("Error updating data quality:", error);
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      addAlert({ type: 'error', title: 'Update Error', description: `Failed to update data quality: ${errorMessage}`, duration: 3000 });
      if (field === "data_source") setDataSource(currentValue || "");
      if (field === "verification") setVerificationStatus(currentValue || "");
      if (field === "methodology_type") setCalculationMethodology(currentValue || "");
    }
  };

  return (
    <div className="mt-4">
      <h2 className="font-bold mb-2">Quality Assurance</h2>
      <div className="bg-[#F8F8F8] dark:bg-[#282828] w-full border rounded p-4 md:flex max-md:flex-col justify-between gap-4">
        <div className="max-md:flex-col w-full max-md:mb-4">
          <div className="w-full mb-2">
            <Label htmlFor="data-source" className="mb-2">Data Source</Label>
            <Select
              value={dataSource}
              onValueChange={(value) => {
                setDataSource(value);
                updateDataQuality("data_source", value, quality_assurance?.data_source);
              }}
            >
              <SelectTrigger id="data-source" className="w-full">
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#282828]">
                {DATA_SOURCE_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-full">
            <Label htmlFor="verification-status" className="mb-2">Verification Status</Label>
            <Select
              value={verificationStatus}
              onValueChange={(value) => {
                setVerificationStatus(value);
                updateDataQuality("verification", value, quality_assurance?.verification);
              }}
            >
              <SelectTrigger id="verification-status" className="w-full">
                <SelectValue placeholder="Select verification status" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#282828]">
                {VERIFICATION_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="max-md:flex-col w-full ">
          <div className="w-full mb-2">
            <Label htmlFor="calculation-methodology" className="mb-2">Calculation Methodology</Label>
            <Select
              value={calculationMethodology}
              onValueChange={(value) => {
                setCalculationMethodology(value);
                updateDataQuality("methodology_type", value, quality_assurance?.methodology_type);
              }}
            >
              <SelectTrigger id="calculation-methodology" className="w-full">
                <SelectValue placeholder="Select calculation methodology" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#282828]">
                {METHODOLOGY_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="score">Data Quality Score</label>
            <Input
              type="text"
              id="score"
              value={dataQualityScore}
              readOnly
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityAssurance;