import requests from "@/Api/requests";

export async function fetchAssessmentData({ previousReportid }) {
  if (!previousReportid) {
    throw new Error("No report ID provided");
  }

  try {
    const response = await requests.issb.get(`/api/v1/reports/${previousReportid}`);
    return response.data.report;
  } catch (error) {
    console.error("Error fetching assessment data:", error);
    throw error;
  }
}
