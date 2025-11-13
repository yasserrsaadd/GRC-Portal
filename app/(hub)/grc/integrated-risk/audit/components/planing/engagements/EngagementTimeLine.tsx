import { Button } from "@/components/common";
import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useCallback, useEffect, useMemo, useState } from 'react';

export function computeAvailableHours(
  ftes: number,
  workdaysPerFte: number,
  hoursPerDay: number,
  nonAuditPct: number,
  trainingPct: number,
  adminPct: number
) {
  const reduction = (nonAuditPct + trainingPct + adminPct) / 100;
  return Math.round(ftes * workdaysPerFte * hoursPerDay * (1 - reduction));
}

export function parseYearsFromTitle(title: string): { start?: number; end?: number } {
  const years = [...title.matchAll(/(19|20)\d{2}/g)].map(m => parseInt(m[0], 10));
  if (years.length >= 2) return { start: Math.min(years[0], years[1]), end: Math.max(years[0], years[1]) };
  if (years.length === 1) return { start: years[0], end: years[0] };
  return {};
}

export function spanColumns(columns: string[], sY: number, sQ: string, eY: number, eQ: string) {
  const key = (y: number, q: string) => `${y}-${q}`;
  const start = columns.indexOf(key(sY, sQ));
  const end = columns.indexOf(key(eY, eQ));
  return start >= 0 && end >= start ? { start, span: end - start + 1 } : { start: 0, span: 1 };
}

interface TimelineItem {
  id: number;
  code: string;
  name: string;
  estimated_hours: number;
  actual_hours: number;
  start_at: string;
  end_at: string;
  period: string;
  period_parsed: {
    start: { quarter: number; year: number };
    end: { quarter: number; year: number };
  };
  priority: string;
  auditor: { id: number; name: string };
  owners: Array<{ id: number; name: string }>;
  members: Array<{ id: number; name: string }>;
}

interface TimelineResponse {
  timeline: {
    items: TimelineItem[];
    year_range: { start: number; end: number };
    statistics: {
      total_engagements: number;
      risk_coverage: {
        critical: number;
        high: number;
        medium: number;
        low: number;
        strategic: number;
        operational: number;
        compliance: number;
      };
      total_estimated_hours: number;
      total_actual_hours: number;
    };
  };
  pagination?: {
    next_cursor: string | null;
    has_more: boolean;
  };
}

const PAGE_SIZE = 7;

const EngagementTimeLine = () => {
  const [data, setData] = useState<TimelineItem[]>([]);
  const [yearRange, setYearRange] = useState<{ start: number; end: number }>({ start: 2025, end: 2025 });
  const [statistics, setStatistics] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Cursor-based pagination state
  const [currentCursor, setCurrentCursor] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [previousCursors, setPreviousCursors] = useState<string[]>([]);

  // Dynamic timeline columns based on year range
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const periodYears = useMemo(() => {
    const ys: number[] = [];
    for (let y = yearRange.start; y <= yearRange.end; y++) {
      ys.push(y);
    }
    return ys;
  }, [yearRange]);

  const timelineColumns = useMemo(
    () => periodYears.flatMap(y => quarters.map(q => `${y}-${q}`)),
    [periodYears]
  );

  const spanCols = useCallback(
    (sY: number, sQ: string, eY: number, eQ: string) =>
      spanColumns(timelineColumns, sY, sQ, eY, eQ),
    [timelineColumns]
  );

  // Helper function to get risk level color
  const getRiskColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-danger text-white';       // Updated to use design system red
      case 'High':
        return 'bg-warning text-black';      // Updated to bright yellow with black text
      case 'Medium':
        return 'bg-info text-white';         // Blue info color
      case 'Low':
        return 'bg-success text-white';      // Updated to use design system green
      default:
        return 'bg-bg-4 text-black';         // Neutral background
    }
  };

  const fetchData = useCallback(async (cursor: string | null = null) => {
    try {
      setLoading(true);
      const res: TimelineResponse = await Requests.Audit.generalGet(
        `engagements/timeline${cursor ? `?cursor=${cursor}&limit=${PAGE_SIZE}` : ""}`
      );

      if (res.timeline) {
        setData(res.timeline.items || []);
        setYearRange(res.timeline.year_range || { start: 2015, end: 2025 });
        setStatistics(res.timeline.statistics || null);
      }

      setNextCursor(res.pagination?.next_cursor || null);
    } catch (err: any) {
      console.error('Error fetching timeline data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(currentCursor);
  }, [currentCursor, fetchData]);

  const handleNext = useCallback(() => {
    if (nextCursor) {
      setPreviousCursors(prev => [...prev, currentCursor || '']);
      setCurrentCursor(nextCursor);
    }
  }, [nextCursor, currentCursor]);

  const handlePrevious = useCallback(() => {
    if (previousCursors.length > 0) {
      const newPreviousCursors = [...previousCursors];
      const previousCursor = newPreviousCursors.pop();
      setPreviousCursors(newPreviousCursors);
      setCurrentCursor(previousCursor || null);
    }
  }, [previousCursors]);

  const hasPrevious = previousCursors.length > 0;
  const hasNext = nextCursor !== null;

  return (
    <div className="overflow-x-scroll max-w-[1100px]">

      {/* Timeline Grid */}
      <div className="overflow-x-scroll max-w-[900px]">
        <div 
          className="grid" 
          style={{ 
            gridTemplateColumns: `280px repeat(${timelineColumns.length}, minmax(64px,1fr))`,
            minWidth: 'fit-content'
          }}
        >
          {/* Header Row - Years */}
          <div className="bg-bg-4 border-border-strong border-b p-2 text-sm font-medium">
            Engagement
          </div>
          {periodYears.map(y => (
            <div 
              key={`y-${y}`} 
              className="bg-bg-4 border-border-strong border-b p-2 text-center font-medium" 
              style={{ gridColumn: `span 4 / span 4` }}
            >
              {y}
            </div>
          ))}

          {/* Header Row - Quarters */}
          <div className="border-border-strong border-b p-2 bg-bg-4"></div>
          {timelineColumns.map((col) => (
            <div 
              key={`q-${col}`} 
              className="border-border-strong bg-bg-4 border-b p-2 text-center text-xs"
            >
              {col.split('-')[1]}
            </div>
          ))}

          {/* Data Rows */}
          {loading ? (
            <div className="col-span-full flex items-center justify-center py-8">
              <Spinner />
            </div>
          ) : data.length === 0 ? (
            <div className="col-span-full flex items-center justify-center py-8 text-text-muted">
              No engagements found
            </div>
          ) : (
            data.map(eng => {
              const startQuarter = `Q${eng.period_parsed.start.quarter}`;
              const endQuarter = `Q${eng.period_parsed.end.quarter}`;
              const { start, span } = spanCols(
                eng.period_parsed.start.year,
                startQuarter,
                eng.period_parsed.end.year,
                endQuarter
              );

              return (
                <React.Fragment key={`row-${eng.id}`}>
                  <div className="border-border-strong border-r border-b p-2 text-sm">
                    {/* <div className="font-medium truncate" title={eng.name}>
                      {eng.name}
                    </div> */}
                    <div className="text-xs text-text-muted mt-1">
                      {eng.code}
                    </div>
                    <div className="text-xs text-text-muted mt-1">
                      Auditor: {eng?.auditor?.name}
                    </div>
                    {/* <div className="text-xs text-text-muted">
                      {eng.owners.length > 0 && `Owner: ${eng.owners[0].name}`}
                    </div> */}
                    <div className="text-xs text-text-muted">
                      {eng.estimated_hours}h estimated
                    </div>
                  </div>

                  {timelineColumns.map((col, idx) => (
                    <div 
                      key={`cell-${eng.id}-${col}`} 
                      className="border-border-strong border-b relative" 
                      style={{ minHeight: 48 }}
                    >
                      {idx === start && span > 0 && (
                        <div
                          className={`absolute inset-y-2 left-1 right-1 rounded text-xs flex items-center justify-center text-white font-medium ${getRiskColor(eng.priority)}`}
                          style={{ 
                            gridColumnEnd: `span ${span}`,
                            width: `calc(${span * 100}% + ${(span - 1) * 100}%)`,
                          }}
                        >
                          {startQuarter} → {endQuarter}
                        </div>
                      )}
                    </div>
                  ))}
                </React.Fragment>
              );
            })
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 mt-4 text-xs">
        <span className="inline-block h-3 w-3 rounded bg-danger"></span> Critical
        <span className="inline-block h-3 w-3 rounded bg-danger"></span> High
        <span className="inline-block h-3 w-3 rounded bg-warning"></span> Medium
        <span className="inline-block h-3 w-3 rounded bg-success"></span> Low
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t mt-4">
        <div className="flex items-center gap-2">
          <Button
            onClick={handlePrevious}
            disabled={!hasPrevious || loading}
            className={`flex items-center gap-1 px-3 py-2 text-sm border border-border-muted ${
              !hasPrevious || loading ? 'bg-bg-5 cursor-not-allowed opacity-50' : 'bg-bg-5 cursor-pointer hover:bg-bg-4'
            }`}
          >
            <ArrowLeft size={15} />
            Previous
          </Button>

          <span className="px-4 py-2 text-sm font-medium">
            Page {previousCursors.length + 1}
          </span>

          <Button
            onClick={handleNext}
            disabled={!hasNext || loading}
            className={`flex items-center gap-1 px-3 py-2 text-sm border border-border-muted ${
              !hasNext || loading 
                ? 'cursor-not-allowed bg-text-muted opacity-50' 
                : 'hover:bg-primary/30 bg-primary/10 text-primary'
            }`}
          >
            Next
            <ArrowRight size={15} />
          </Button>

          {loading && <Spinner />}
        </div>

        <div className="text-sm text-text-muted">
          Showing {data.length} engagement{data.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
};

export default EngagementTimeLine;