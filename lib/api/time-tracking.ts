import type { EntryData } from '../types/timetracking.types';
import Request from './request';

class TimeTracking {
  async getAllLogs() {
    const response = await Request.get('/decision-sight/time-tracking');
    return response.data;
  }

  async getCurrentUserLogs() {
    const response = await Request.get('/decision-sight/time-tracking/current');
    return response.data;
  }

  async createNewEntry(entryData: EntryData) {
    const response = await Request.post('/decision-sight/time-tracking', entryData);
    return response.data;
  }

  async updateLog(logData: EntryData, logId: number) {
    const response = await Request.put(`/decision-sight/time-tracking/${logId}`, logData);
    return response.data;
  }

  async deleteLog(logId: number) {
    const response = await Request.delete(`/decision-sight/time-tracking/${logId}`);
    return response.data;
  }

  async getUserTimesheet() {
    const response = await Request.get('/decision-sight/time-tracking/timesheet');
    return response.data;
  }

  async updateTimesheet(timeSheet: any) {
    const response = await Request.put('/decision-sight/time-tracking/timesheet', timeSheet);
    return response.data;
  }

  async approveLog(logId: number) {
    const response = await Request.put(`/decision-sight/time-tracking/${logId}/approve`);
    return response.data;
  }

  async declineLog(logId: number) {
    const response = await Request.put(`/decision-sight/time-tracking/${logId}/decline`);
    return response.data;
  }

  async getMyTimeSummary() {
    const response = await Request.get('/decision-sight/time-tracking/summary');
    return response.data;
  }

  async exportLogs() {
    const response = await Request.get('/time-tracking/export');
    return response.data;
  }

  async getUtilization(params?: { from?: string; to?: string }) {
    const response = await Request.get('/decision-sight/time-tracking/utilization', params);
    return response.data;
  }
}

export default TimeTracking;
