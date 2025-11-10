import Request from './request';

class QaManagement {
  async getGIASFramework() {
    const response = await Request.get('/decision-sight/qaip-gias/framework');
    return response.data;
  }
}

export default QaManagement;
