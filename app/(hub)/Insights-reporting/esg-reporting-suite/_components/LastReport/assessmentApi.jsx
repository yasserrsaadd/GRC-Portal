import axios from "axios";

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

export async function fetchAssessmentData({ previousReportid }) {
  if (!previousReportid) {
    throw new Error("No report ID provided");
  }

  try {
    const response = await axios.get(`${ISSB_API_URL}/api/v1/reports/${previousReportid}`, {
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
    });
    return response.data.report;
  } catch (error) {
    console.error("Error fetching assessment data:", error);
    throw error;
  }
}
