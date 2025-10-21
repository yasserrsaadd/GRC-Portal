import { EntryData } from '../types/timetracking.types';
import Request from './request';

class TimeTracking {
  async getAllLogs() {
    const response = await Request.get('/decision-sight/time-tracking');
    return response.data;
  }

  async createNewEntry(entryData: EntryData) {
    const response = await Request.post('/decision-sight/time-tracking', entryData);
    return response.data;
  }

  async getMyTimeSummary() {
    const response = await Request.get('/decision-sight/time-tracking/summary');
    return response.data;
  }
}

export default TimeTracking;
