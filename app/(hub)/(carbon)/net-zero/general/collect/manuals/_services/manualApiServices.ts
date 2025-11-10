
import Requests from '@/lib/api';
import { CompanyAsset, ManualFormValues } from '@/lib/types/collect.types';
import axios from 'axios';
import dayjs from 'dayjs';

/**
 * Step 1: Uploads evidence files to the server.
 * @param files - An array of File objects to upload.
 * @returns A promise that resolves to an array of evidence URIs from the server.
 */
const uploadEvidenceFiles = async (files: File[]): Promise<string[]> => {
  if (!files || files.length === 0) {
    return []; // No files to upload
  }

  const formData = new FormData();
  files.forEach((file) => formData.append("evidence_files", file));

  const { data: uploadedFile } = await Requests.S2.post(
    "/carbon-factors/upload_evidence_files",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return uploadedFile; // Assuming this is the array of URIs
};

/**
 * Step 2: Posts the final JSON payload for the manual input form.
 * @param payload - The complete JSON object to be sent to the server.
 * @returns A promise that resolves with the server's response.
 */
const postManualInput = async (payload: any) => {
  return Requests.S2.post("/carbon-factors/submit-manual-inputs-form", payload);
};

/**
 * Main service function to orchestrate the form submission process.
 * @param formValues - The validated data from the Mantine form.
 * @param allAssets - A complete list of company assets to find the asset ID.
 * @param emissionSourceId - The ID of the selected emission source.
 * @returns A promise that resolves with the final response data.
 */
export const submitManualForm = async (
  formValues: ManualFormValues,
  allAssets: CompanyAsset[],
  emissionSourceId: string | undefined
) => {
  try {
    const evidenceUris = await uploadEvidenceFiles(formValues.file);

    const companyAssetID = allAssets.find(
      (asset) => asset.assetName === formValues.assets
    )?.id;

    if (!companyAssetID) {
        throw new Error("Selected company asset could not be found.");
    }

    // 3. Construct the final API payload from the form values
    const apiPayload = {
      from_date: dayjs(formValues.fromDate).format("DD/MM/YYYY"),
      to_date: dayjs(formValues.toDate).format("DD/MM/YYYY"),
      activity: formValues.activity || {},
      eFactors: formValues.eFactors || {},
      uom: formValues.uom || {},
      asset_type_id: emissionSourceId,
      company_asset_id: companyAssetID,
      department_project_id: parseInt(formValues.departmentProject!),
      quantity: formValues.quantity || {},
      reporting_year: formValues.reportingYear ? Number(formValues.reportingYear) : null,
      evidence_uris: evidenceUris,
      additionalPayload: formValues.additionalPayload || null,
      source_physical: formValues.source_physical,
      source_service: formValues.source_service,
      location_specificity: formValues.location_specificity,
      asset_type_name: formValues.assetsType,
      actual_data: formValues.actual_data === 'actual',
      input_type: "manual",
    };

    const response = await postManualInput(apiPayload);
    return response.data;

  } catch (error) {
    console.error("Error submitting manual form:", error);
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || error.response?.data?.error || "Submission failed");
    }
    throw new Error("An unknown error occurred during submission.");
  }
};
