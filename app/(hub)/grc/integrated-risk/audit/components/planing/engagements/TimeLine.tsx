import Requests from '@/lib/api';
import { ChevronDown, Filter, Grid, Plus, Table2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';

// Priority color mapping
const PRIORITY_COLORS = {
  'Critical': '#dc2626',
  'High': '#ec4899',
  'Medium': '#f59e0b',
  'Low': '#10b981'
};

// Mock data for development/testing
const MOCK_DATA = {
  timeline: {
    items: [
      {
        id: 1,
        code: "ENG-000001",
        name: "Procurement Audit",
        estimated_hours: 200,
        actual_hours: 0,
        start_at: "2025-01-01T00:00:00.000Z",
        end_at: "2025-06-30T00:00:00.000Z",
        period: "Q1 - Q2",
        period_parsed: {
          start: { quarter: 1, year: 2025 },
          end: { quarter: 2, year: 2025 }
        },
        priority: "Critical",
        department: "Finance",
        auditor: { id: 1, name: "John Doe" },
        owner: { id: 1, name: "John Doe" },
        members: []
      },
      {
        id: 2,
        code: "ENG-000002",
        name: "Cybersecurity Review",
        estimated_hours: 320,
        actual_hours: 0,
        start_at: "2025-04-01T00:00:00.000Z",
        end_at: "2025-06-30T00:00:00.000Z",
        period: "Q2 - Q1",
        period_parsed: {
          start: { quarter: 2, year: 2025 },
          end: { quarter: 1, year: 2026 }
        },
        priority: "High",
        department: "IT",
        auditor: { id: 2, name: "Jane Smith" },
        owner: { id: 2, name: "Jane Smith" },
        members: []
      },
      {
        id: 3,
        code: "ENG-000003",
        name: "Payroll Controls",
        estimated_hours: 180,
        actual_hours: 0,
        start_at: "2026-07-01T00:00:00.000Z",
        end_at: "2026-09-30T00:00:00.000Z",
        period: "Q3 - Q3",
        period_parsed: {
          start: { quarter: 3, year: 2026 },
          end: { quarter: 3, year: 2026 }
        },
        priority: "Medium",
        department: "HR",
        auditor: { id: 3, name: "Mike Johnson" },
        owner: { id: 3, name: "Mike Johnson" },
        members: []
      },
      {
        id: 4,
        code: "ENG-000004",
        name: "Third Party Risk",
        estimated_hours: 240,
        actual_hours: 0,
        start_at: "2027-07-01T00:00:00.000Z",
        end_at: "2027-12-31T00:00:00.000Z",
        period: "Q3 - Q4",
        period_parsed: {
          start: { quarter: 3, year: 2027 },
          end: { quarter: 4, year: 2027 }
        },
        priority: "Critical",
        department: "Procurement",
        auditor: { id: 4, name: "Sarah Lee" },
        owner: { id: 4, name: "Sarah Lee" },
        members: []
      }
    ],
    year_range: {
      start: 2025,
      end: 2025
    },
    statistics: {
      total_engagements: 4,
      risk_coverage: {
        critical: 6,
        high: 4,
        medium: 0,
        low: 0,
        compliance: 2
      },
      total_estimated_hours: 940,
      total_actual_hours: 0
    }
  }
};

const Timeline = () => {
  const [viewMode, setViewMode] = useState('timeline');
  const [timelineData, setTimelineData] = useState<typeof MOCK_DATA | null>(null);;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


    // Cursor-based pagination state
    const [currentCursor, setCurrentCursor] = useState<string | null>(null);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [previousCursors, setPreviousCursors] = useState<string[]>([]);

  const fetchData = async (cursor: string | null = null) => {
    try {
      setLoading(true);
      const res = await Requests.Audit.generalGet(
        `engagements/timeline${cursor ? `&cursor=${cursor}` : ""}`
      );

      setTimelineData(res || []);
      setNextCursor(res.pagination?.next_cursor || null);

    } catch (err: any) {
      // addAlert?.({
      //     type: 'error',
      //     title: 'Error',
      //     description: 'An error occurred while fetching engagements. Please try again.',
      // });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentCursor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCursor]);
  const handleNext = () => {
    if (nextCursor) {
      setPreviousCursors(prev => [...prev, currentCursor || '']);
      setCurrentCursor(nextCursor);
    }
  };

  const handlePrevious = () => {
    if (previousCursors.length > 0) {
      const newPreviousCursors = [...previousCursors];
      const previousCursor = newPreviousCursors.pop();
      setPreviousCursors(newPreviousCursors);
      setCurrentCursor(previousCursor || null);
    }
  };

  /**
   * Calculate grid position for an engagement based on period_parsed
   * Returns the starting column and span for CSS Grid positioning
   */
  const calculateGridPosition = (periodParsed:any, baseYear = 2025) => {
    // Calculate absolute quarter position from base year
    const startCol = (periodParsed.start.year - baseYear) * 4 + (periodParsed.start.quarter - 1);
    const endCol = (periodParsed.end.year - baseYear) * 4 + (periodParsed.end.quarter - 1);
    
    return {
      startColumn: startCol,
      span: endCol - startCol + 1
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading engagements...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  if (!timelineData) {
    return null;
  }

  if (!timelineData?.timeline) {
    return null;
  }

  const { items, year_range, statistics } = timelineData.timeline;
  const baseYear = year_range.start;
  const years = [baseYear, baseYear + 1, baseYear + 2];
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

  // Calculate statistics for badges
  const highRisksCovered = statistics.risk_coverage.high + statistics.risk_coverage.medium + statistics.risk_coverage.low;
  const totalRisks = highRisksCovered + statistics.risk_coverage.critical;
  const criticalUnaddressed = statistics.risk_coverage.critical;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Grid className="w-5 h-5 text-gray-700" />
              <h1 className="text-xl font-semibold text-gray-900">Engagements (Multi-Year)</h1>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-between">
            {/* Statistics Badges */}
            <div className="flex gap-3">
              <div className="bg-green-500 text-white px-4 py-2 rounded-md text-sm font-medium">
                {highRisksCovered}/{totalRisks} High Risks Covered
              </div>
              <div className="bg-yellow-500 text-white px-4 py-2 rounded-md text-sm font-medium">
                {criticalUnaddressed} Critical Risks Unaddressed
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'table'
                    ? 'bg-gray-200 text-gray-900'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Table2 className="w-4 h-4 inline mr-1" />
                Table
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'timeline'
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                Timeline
              </button>
              <button className="px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-md text-sm font-medium hover:bg-gray-50">
                <Filter className="w-4 h-4 inline mr-1" />
                Filter
              </button>
              <button className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">
                <Plus className="w-4 h-4 inline mr-1" />
                Add Engagement
              </button>
            </div>
          </div>
        </div>

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 overflow-x-auto">
            {items.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No engagements found. Click "Add Engagement" to create one.
              </div>
            ) : (
              <div className="min-w-[1200px]">
                {/* Grid container with fixed left column and 12 quarter columns */}
                <div style={{ display: 'grid', gridTemplateColumns: '250px repeat(12, 1fr)', gap: '0' }}>
                  {/* Header: Engagement label */}
                  <div className="font-semibold text-sm text-gray-700 pb-3 border-b border-gray-200">
                    Engagement
                  </div>

                  {/* Year Headers */}
                  {years.map((year) => (
                    <div
                      key={year}
                      className="font-semibold text-sm text-gray-900 text-center pb-3 border-b border-gray-200"
                      style={{ gridColumn: 'span 4' }}
                    >
                      {year}
                    </div>
                  ))}

                  {/* Empty cell for alignment */}
                  <div className="py-2"></div>

                  {/* Quarter Headers */}
                  {years.map((year) =>
                    quarters.map((quarter, qIndex) => (
                      <div
                        key={`${year}-${quarter}`}
                        className="text-xs text-gray-500 text-center py-2 border-b border-gray-200"
                      >
                        {quarter}
                      </div>
                    ))
                  )}

                  {/* Engagement Rows */}
                  {items.map((engagement) => {
                    const { startColumn, span } = calculateGridPosition(
                      engagement.period_parsed,
                      baseYear
                    );

                    return (
                      <React.Fragment key={engagement.id}>
                        {/* Left Column: Engagement Info */}
                        <div className="py-3 border-b border-gray-200">
                          <div className="font-medium text-sm text-gray-900 mb-1">
                            {engagement.name}
                          </div>
                          <div className="text-xs text-blue-600">
                            {engagement.department || 'General'}
                          </div>
                          <div className="text-xs text-gray-500">
                            • {engagement.estimated_hours}h
                          </div>
                        </div>

                        {/* Empty divs before the engagement bar */}
                        {Array.from({ length: startColumn }).map((_, i) => (
                          <div key={`empty-before-${engagement.id}-${i}`} className="border-b border-gray-200"></div>
                        ))}

                        {/* Engagement Bar */}
                        <div
                          className="py-3 border-b border-gray-200 px-1"
                          style={{ gridColumn: `span ${span}` }}
                        >
                          <div
                            className="h-8 rounded flex items-center justify-center bg-danger text-white text-xs font-medium"
                            // style={{ backgroundColor: PRIORITY_COLORS[engagement.priority] }}
                          >
                            {engagement.period}
                          </div>
                        </div>

                        {/* Empty divs after the engagement bar */}
                        {Array.from({ length: 12 - startColumn - span }).map((_, i) => (
                          <div key={`empty-after-${engagement.id}-${i}`} className="border-b border-gray-200"></div>
                        ))}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-6 mt-6 pt-4 border-t border-gray-200">
                  {Object.entries(PRIORITY_COLORS).map(([priority, color]) => (
                    <div key={priority} className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: color }}
                      ></div>
                      <span className="text-xs text-gray-600">{priority}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Period
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {items.map((engagement:any) => (
                  <tr key={engagement.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {engagement.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {engagement.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                      {engagement.department || 'General'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {engagement.estimated_hours}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {engagement.period}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className="px-2 py-1 text-xs font-medium rounded text-white bg-danger"
                        // style={{ backgroundColor: PRIORITY_COLORS[engagement.priority] }}
                      >
                        {engagement.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timeline;