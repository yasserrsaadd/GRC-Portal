import Request from "./request";

class Support {
  // Add your API methods here
  // Example:
  async getSupportTickets() {
    const response = await Request.get('/support/tickets');
    return response.data;
  }
}

export default Support;
