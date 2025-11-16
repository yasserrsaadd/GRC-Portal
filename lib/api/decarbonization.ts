import Request from "./request";

class Decarbonization {
  async getAssessment() {
    try {
      const response = await Request.get('https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/get-assessment');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getStrategies() {
    try {
      const response = await Request.get('https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async strategiesBulkUpdateStatus({ strategy_ids, status }: { strategy_ids: (string | number)[], status: string }) {
    try {
      const response = await Request.patch(
        "https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/bulk-update-status",
        {
          strategy_ids,
          status
        }
      );
      return { data: response.data, success: true, message: "Status updated successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async strategiesBulkDelete({ strategy_ids }: { strategy_ids: (string | number)[] }) {
    try {
      const response = await Request.post(
        "https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/bulk-delete",
        {
          strategy_ids
        }
      )
      return { data: response.data, success: true, message: "Deleted successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async updateStrategy({ formData, strategy_id }: { formData: (any), strategy_id: (string | number) }) {
    try {
      const response = await Request.put(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}`,
        {
          formData
        }
      )
      return { data: response.data, success: true, message: "Updated successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async getSingleStrategy({ strategy_id }: { strategy_id: (string | number) }) {
    try {
      const response = await Request.get(`https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}`)
      return { data: response.data, success: true, message: "Done Getting Data!" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async updateTaskToCompleted({ strategy_id, task_id }: { strategy_id: (string | number), task_id: (string | number) }) {
    try {
      const response = await Request.put(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}/tasks/${task_id}`,
        {
          status: "COMPLETED"
        }
      )
      return { data: response.data, success: true, message: "Updated successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async deleteTask({ strategy_id, task_id }: { strategy_id: (string | number), task_id: (string | number) }) {
    try {
      const response = await Request.post(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}/tasks/delete`,
        {
          task_ids: [task_id]
        }
      )
      return { data: response.data, success: true, message: "Deleted successfully" };
    } catch (error: any) {
      return { data: null, success: false, message: error.message };
    }
  }

  async updateTask({ strategy_id, task_id, due_date, description, assignees }: { strategy_id: (string | number), task_id: (string | number), assignees: (string[]), description: (string), due_date: (string | number) }) {
    try {
      const response = await Request.put(
        `https://leveluppportals2api-staging.azurewebsites.net/decarbonize/strategy-planner/strategies/${strategy_id}/tasks/${task_id}`,
        {
          assignees: assignees,
          description: description,
          due_date: due_date
        }
      )
      return { data: response.data, success: true, message: "Updated successfully" };

    } catch (error: any) {

    }
  }
}

export default Decarbonization;
