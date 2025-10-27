import Request from "./request";

class S1 {
  async getAdditionalAssessmentData() {
    const response = await Request.get(
      '/s1/get_additional_assessment_data',
      undefined, // params
      {
        headers: {
          assessmentName: "Double Materiality",
          toolName: "Double Materiality Assessment",
        }
      }
    );
    return response.data;
  }
}

export default S1;
