import { Button } from "@/components/common";
import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useEffect, useMemo, useState } from 'react';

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

const EngagementTimeLine = () => {
    
  // Mock data supports planned window (start/end) for timeline
  const engagements = [
    { id: 1, year: 2025, quarter: 'Q1', title: 'Procurement Audit', risk: 'High', owner: 'Finance', hours: 200, priority: '1', lead: 'John Doe', status: 'Planned', startYear: 2025, startQuarter: 'Q1', endYear: 2025, endQuarter: 'Q2' },
    { id: 2, year: 2025, quarter: 'Q2', title: 'Cybersecurity Review', risk: 'Critical', owner: 'IT', hours: 320, priority: '1', lead: 'Jane Smith', status: 'Planned', startYear: 2025, startQuarter: 'Q2', endYear: 2026, endQuarter: 'Q1' },
    { id: 3, year: 2026, quarter: 'Q3', title: 'Payroll Controls', risk: 'Medium', owner: 'HR', hours: 180, priority: '2', lead: 'Alex Lee', status: 'Planned', startYear: 2026, startQuarter: 'Q3', endYear: 2026, endQuarter: 'Q3' },
    { id: 4, year: 2027, quarter: 'Q4', title: 'Third Party Risk', risk: 'High', owner: 'Procurement', hours: 240, priority: '2', lead: 'Sara Khan', status: 'Planned', startYear: 2027, startQuarter: 'Q3', endYear: 2027, endQuarter: 'Q4' }
  ];

  // Dynamic Plan Period + Timeline helpers
  const startYear = Math.min(...engagements.map(e => e.year));
  const endYear = Math.max(...engagements.map(e => e.year));
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const periodYears = useMemo(() => { const ys: number[] = []; for (let y = startYear; y <= endYear; y++) ys.push(y); return ys; }, [startYear, endYear]);
  const timelineColumns = useMemo(() => periodYears.flatMap(y => quarters.map(q => `${y}-${q}`)), [periodYears]);
  const spanCols = (sY: number, sQ: string, eY: number, eQ: string) => spanColumns(timelineColumns, sY, sQ, eY, eQ);

  // Risk coverage (from Audit Universe tab - to be injected later)
  const [riskHighTotal] = useState(10);
  const [riskCriticalTotal] = useState(3);
  const coveredHigh = engagements.filter(e => e.risk === 'High').length;
  const coveredCritical = engagements.filter(e => e.risk === 'Critical').length;
  const uncoveredCritical = Math.max(riskCriticalTotal - coveredCritical, 0);

  const [data, setData] = useState<any[]>([]);
  console.log("🚀 ~ EngagementTimeLine ~ data:", data)
  const [loading, setLoading] = useState(false);


  const PAGE_SIZE = 7;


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

        setData(res.engagements || []);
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


const hasPrevious = previousCursors.length > 0;
const hasNext = nextCursor !== null;

  return (
    <div>
        <div className="grid" style={{ gridTemplateColumns: `240px repeat(${timelineColumns.length}, minmax(64px,1fr))` }}>
                      <div className="bg-bg-4 border-border-strong border-b p-2 text-sm font-medium">Engagement</div>
                      {periodYears.map(y => (
                        <div key={`y-${y}`} className="bg-bg-4 border-border-strong border-b p-2 text-center font-medium col-span-4" style={{ gridColumn: `span 4 / span 4` }}>{y}</div>
                      ))}
                      <div className="border-border-strong border-b p-2 bg-bg-4"></div>
                      {timelineColumns.map((col) => (
                        <div key={`q-${col}`} className="border-border-strong bg-bg-4 border-b p-2 text-center text-xs">{col.split('-')[1]}</div>
                      ))}
                      {engagements.map(eng => {
                        const { start, span } = spanCols(eng.startYear, eng.startQuarter, eng.endYear, eng.endQuarter);
                        return (
                          <React.Fragment key={`row-${eng.id}`}>
                            <div className="border-border-strong border-r p-2 text-sm truncate">
                              {eng.title}
                              <div className="text-xs text-gray-500">{eng.owner} • {eng.hours}h</div>
                            </div>
                            {timelineColumns.map((col, idx) => (
                              <div key={`cell-${eng.id}-${col}`} className="border-border-strong border-b" style={{ minHeight: 40 }}>
                                {idx === start && (
                                  <div
                                    className={`h-6 mt-2 mx-1 rounded text-xs flex items-center justify-center text-white ${eng.risk === 'Critical' ? 'bg-rose-600' :
                                        eng.risk === 'High' ? 'bg-red-500' :
                                          eng.risk === 'Medium' ? 'bg-amber-500 text-black' : 'bg-green-500'
                                      }`}
                                    style={{ gridColumnEnd: `span ${span}` }}
                                  >
                                    {eng.startQuarter} → {eng.endQuarter}
                                  </div>
                                )}
                              </div>
                            ))}
                          </React.Fragment>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-3 mt-3 text-xs">
                      <span className="inline-block h-3 w-3 rounded bg-rose-600"></span> Critical
                      <span className="inline-block h-3 w-3 rounded bg-red-500"></span> High
                      <span className="inline-block h-3 w-3 rounded bg-amber-500"></span> Medium
                      <span className="inline-block h-3 w-3 rounded bg-green-500"></span> Low
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                    <Button
                        onClick={handlePrevious}
                        disabled={!hasPrevious}
                        className={`flex items-center gap-1 px-3 py-2 text-sm border border-border-muted ${!hasPrevious ? 'bg-bg-5 cursor-not-allowed' : 'bg-bg-5 cursor-pointer'}`}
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
                        className={`${loading ? 'cursor-not-allowed bg-text-muted' : ''} hover:bg-primary/30 bg-primary/10 flex items-center gap-1 px-3 py-2 text-sm border border-border-muted text-primary`}
                    >
                        Next
                        <ArrowRight size={15} />
                    </Button>
                    {loading && <Spinner />}
                </div>

                <div className="text-sm">
                    Showing {data.length} items
                </div>
            </div>
    </div>
  )
}

export default EngagementTimeLine