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

  async updateOwners(updatedTopics: any[]) {
    const response = await Request.post(`/s1/post_additional_scope`,
      { topics: updatedTopics },
              {
          headers: {
            assessmentName: "Double Materiality",
            toolName: "Double Materiality Assessment",
            scopeName: "double",
          },
        }
    );
    return response.data;
  }
}

export default S1;
