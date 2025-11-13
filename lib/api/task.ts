import Request from "./request";

class Task {
  async getTasks() {
    const response = await Request.get('/task/tasks');
    return response.data.tasks;
  }

  async getTasksOverview() {
    const response = await Request.get('/task/tasks/overview');
    return response.data;
  }
}

export default Task;
