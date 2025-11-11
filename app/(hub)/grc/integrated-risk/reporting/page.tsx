import {
  AdditionalReports,
  BoardRiskCommitteeReport,
  InternalAuditReport,
  RecentReportHistory,
  ReportingHeader,
  StatsCards,
} from './_components';

export default function ReportingPage() {
  return (
    <div className="container mx-auto rounded-lg p-6 max-w-7xl bg-[#FFFFFF] dark:bg-[#1E1E1E]">
      {/* Header Section */}
      <ReportingHeader />

      {/* Statistics Cards */}
      <StatsCards />

      {/* Main Reports Section */}
      <div className="space-y-4 mb-4">
        <BoardRiskCommitteeReport />
        <InternalAuditReport />
      </div>

      {/* Additional Reports and History */}
      <div className="space-y-4">
        <AdditionalReports />
        <RecentReportHistory />
      </div>
    </div>
  );
}
