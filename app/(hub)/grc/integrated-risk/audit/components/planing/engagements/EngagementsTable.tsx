import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import React, { useMemo, useState } from 'react';
// import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import TableActions from "@/components/auditSystem/tableactions/tableactions";
import { SimpleModal } from "@/components/SimpleModal";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Filter } from 'lucide-react';
import AddEngagementForm from "./AddEngagementForm";

// ==== Pure helpers (also used by inline tests) ====
export function computeAvailableHours(
  ftes:number,
  workdaysPerFte:number,
  hoursPerDay:number,
  nonAuditPct:number,
  trainingPct:number,
  adminPct:number
){
  const reduction = (nonAuditPct + trainingPct + adminPct)/100;
  return Math.round(ftes * workdaysPerFte * hoursPerDay * (1 - reduction));
}

export function parseYearsFromTitle(title: string): { start?: number; end?: number } {
  const years = [...title.matchAll(/(19|20)\d{2}/g)].map(m => parseInt(m[0], 10));
  if (years.length >= 2) return { start: Math.min(years[0], years[1]), end: Math.max(years[0], years[1]) };
  if (years.length === 1) return { start: years[0], end: years[0] };
  return {};
}

export function spanColumns(columns:string[], sY:number, sQ:string, eY:number, eQ:string){
  const key = (y:number,q:string)=>`${y}-${q}`;
  const start = columns.indexOf(key(sY,sQ));
  const end = columns.indexOf(key(eY,eQ));
  return start>=0 && end>=start ? {start, span: end-start+1} : {start:0, span:1};
}

export default function EngagementsTable() {
  const [expandedYears, setExpandedYears] = useState(['2024']);
  const [selectedPlan, setSelectedPlan] = useState('Strategic Plan 2025-2027');
  const [openSheet, setOpenSheet] = useState(false);
  const [sheetMode, setSheetMode] = useState<'view'|'edit'>('view');
  const [currentEngagement, setCurrentEngagement] = useState<any>(null);
  const [engagementsView, setEngagementsView] = useState<'table'|'timeline'>('table');

  const plans: Record<string, string[]> = {
    'Strategic Plans': ['Strategic Plan 2025-2027', 'Strategic Plan 2022-2024'],
    'Annual Plans': ['Annual Plan 2025', 'Annual Plan 2024', 'Annual Plan 2023']
  };

  // Mock data supports planned window (start/end) for timeline
  const engagements = [
    { id: 1, year: 2025, quarter: 'Q1', title: 'Procurement Audit', risk: 'High', owner: 'Finance', hours: 200, priority: '1', lead: 'John Doe', status: 'Planned', startYear: 2025, startQuarter: 'Q1', endYear: 2025, endQuarter: 'Q2' },
    { id: 2, year: 2025, quarter: 'Q2', title: 'Cybersecurity Review', risk: 'Critical', owner: 'IT', hours: 320, priority: '1', lead: 'Jane Smith', status: 'Planned', startYear: 2025, startQuarter: 'Q2', endYear: 2026, endQuarter: 'Q1' },
    { id: 3, year: 2026, quarter: 'Q3', title: 'Payroll Controls', risk: 'Medium', owner: 'HR', hours: 180, priority: '2', lead: 'Alex Lee', status: 'Planned', startYear: 2026, startQuarter: 'Q3', endYear: 2026, endQuarter: 'Q3' },
    { id: 4, year: 2027, quarter: 'Q4', title: 'Third Party Risk', risk: 'High', owner: 'Procurement', hours: 240, priority: '2', lead: 'Sara Khan', status: 'Planned', startYear: 2027, startQuarter: 'Q3', endYear: 2027, endQuarter: 'Q4' }
  ];

  const historicalPlans: Record<string, any[]> = {
    '2024': [
      { year: 2024, quarter: 'Q1', title: 'Finance Controls Review', risk: 'Medium', owner: 'Finance', hours: 210, lead: 'Tom Ray', status: 'Completed' }
    ],
    '2023': [
      { year: 2023, quarter: 'Q2', title: 'IT General Controls', risk: 'High', owner: 'IT', hours: 260, lead: 'Liam Chen', status: 'Completed' }
    ]
  };

  const toggleYear = (year: string) => {
    setExpandedYears(prev => prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year]);
  };


  // Dynamic Plan Period + Timeline helpers
  const startYear = Math.min(...engagements.map(e=>e.year));
  const endYear = Math.max(...engagements.map(e=>e.year));
  const quarters = ['Q1','Q2','Q3','Q4'];
  const periodYears = useMemo(()=>{ const ys:number[]=[]; for(let y=startYear;y<=endYear;y++) ys.push(y); return ys; },[startYear,endYear]);
  const timelineColumns = useMemo(() => periodYears.flatMap(y => quarters.map(q => `${y}-${q}`)), [periodYears]);
  const spanCols = (sY: number, sQ: string, eY: number, eQ: string) => spanColumns(timelineColumns, sY, sQ, eY, eQ);

  const totalPlannedHours = engagements.reduce((a,b)=>a + (b.hours||0),0);

  const isStrategic = selectedPlan.toLowerCase().includes('strategic');
  const isAnnual = selectedPlan.toLowerCase().includes('annual');
  const periodDisplay = isStrategic ? `${startYear}-${endYear}` : (isAnnual ? (startYear===endYear ? `${startYear}` : `${startYear}-${endYear}`) : `${startYear}`);

  // Capacity inputs (controlled) + computed KPIs
  const [ftes, setFtes] = useState(6);
  const [workdaysPerFte, setWorkdaysPerFte] = useState(210);
  const [hoursPerDay, setHoursPerDay] = useState(7.5);
  const [nonAuditPct, setNonAuditPct] = useState(20);
  const [trainingPct, setTrainingPct] = useState(5);
  const [adminPct, setAdminPct] = useState(5);

  const availableHours = useMemo(
    () => computeAvailableHours(ftes, workdaysPerFte, hoursPerDay, nonAuditPct, trainingPct, adminPct),
    [ftes, workdaysPerFte, hoursPerDay, nonAuditPct, trainingPct, adminPct]
  );
  const utilization = totalPlannedHours > 0 && availableHours > 0 ? (totalPlannedHours/availableHours)*100 : 0;
  const bufferHours = Math.max(availableHours - totalPlannedHours, 0);
  const utilColor = utilization >= 95 ? 'text-rose-600' : utilization < 80 ? 'text-amber-600' : 'text-green-600';

  // Risk coverage (from Audit Universe tab - to be injected later)
  const [riskHighTotal] = useState(10);
  const [riskCriticalTotal] = useState(3);
  const coveredHigh = engagements.filter(e=>e.risk==='High').length;
  const coveredCritical = engagements.filter(e=>e.risk==='Critical').length;
  const uncoveredCritical = Math.max(riskCriticalTotal - coveredCritical, 0);



  const openEngagement = (eng: any, mode: 'view'|'edit'='view') => {
    setCurrentEngagement(eng);
    setSheetMode(mode);
    setOpenSheet(true);
  };

  

  
  const [showNewDialog, setShowNewDialog] = useState(false);


  return (

    <>
    <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New File</DialogTitle>
            <DialogDescription>
              Provide a name for your new file. Click create when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    <div className="flex h-screen border-2 border-border-strong rounded-xl">

      {/* Right Panel */}
      <div className="flex-1 p-6 overflow-y-auto">

        {/* MAIN ACCORDION */}
        <Accordion type="multiple" defaultValue={["overview", "capacity", "engagements"]} className="space-y-4">

          {/* Engagements Section */}
          <AccordionItem value="engagements">
            <AccordionTrigger>Engagements (Multi-Year)</AccordionTrigger>
            <AccordionContent>
              <div className="flex items-center justify-between mb-3">
                <div className="flex gap-2">
                  <Badge className="bg-green-500 text-white">{Math.min(coveredHigh, riskHighTotal)}/{riskHighTotal} High Risks Covered</Badge>
                  <Badge className="bg-yellow-400 text-black">{uncoveredCritical} Critical Risks Unaddressed</Badge>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setEngagementsView('table')}
                    className={`${
                      (engagementsView === 'table'
                        ? 'bg-primary text-white'
                        : 'bg-section  text-primary'
                      )} border-2 border-border-strong`
                    }
                  >
                    Table
                  </Button>
                  <Button
                    onClick={() => setEngagementsView('timeline')}
                    className={`${
                      (engagementsView === 'timeline'
                        ? 'bg-primary text-white'
                        : 'bg-section text-primary'
                      )} border-2 border-border-strong`
                    }
                  >
                    Timeline
                  </Button>
                  <Button className="flex items-center gap-1"><Filter className="h-4 w-4"/>Filter</Button>
                  <SimpleModal Button={
                  <Button className="flex items-center gap-1">+ Add Engagement</Button>

                  }>
<AddEngagementForm />
                  </SimpleModal>
                </div>
              </div>

              {engagementsView==='table' && (
                <Card className="shadow-sm">
                  <CardContent className="p-0">
                    <div className="h-[50vh]">
                      <Table>
                        <TableHeader className="bg-gray-100 sticky top-0">
                          <TableRow>
                            <TableHead>Year</TableHead>
                            <TableHead>Quarter</TableHead>
                            <TableHead>Engagement</TableHead>
                            <TableHead>Risk</TableHead>
                            <TableHead>Owner</TableHead>
                            <TableHead>Hours</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Lead</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {engagements.map(eng => (
                            <TableRow key={eng.id} className="hover:bg-gray-50">
                              <TableCell>{eng.year}</TableCell>
                              <TableCell>{eng.quarter}</TableCell>
                              <TableCell>{eng.title}</TableCell>
                              <TableCell>
                                <Badge className={
                                  eng.risk==='Critical' ? 'bg-rose-600 text-white' :
                                  eng.risk==='High' ? 'bg-red-500 text-white' :
                                  eng.risk==='Medium' ? 'bg-amber-400 text-black' :
                                  'bg-green-500 text-white'
                                }>
                                  {eng.risk}
                                </Badge>
                              </TableCell>
                              <TableCell>{eng.owner}</TableCell>
                              <TableCell>{eng.hours}</TableCell>
                              <TableCell>{eng.priority}</TableCell>
                              <TableCell>{eng.lead}</TableCell>
                              <TableCell>{eng.status}</TableCell>
                              <TableCell className="">
                               <TableActions
                                actions={[{label: "view", handler: () => setShowNewDialog(true)},]}
                               />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              )}

              {engagementsView==='timeline' && (
                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <div className="border rounded">
                      <div className="grid" style={{gridTemplateColumns:`240px repeat(${timelineColumns.length}, minmax(64px,1fr))`}}>
                        <div className="bg-gray-100 border-b p-2 text-sm font-medium">Engagement</div>
                        {periodYears.map(y => (
                          <div key={`y-${y}`} className="bg-gray-100 border-b p-2 text-center font-medium col-span-4" style={{gridColumn:`span 4 / span 4`}}>{y}</div>
                        ))}
                        <div className="bg-gray-50 border-b p-2"></div>
                        {timelineColumns.map((col)=> (
                          <div key={`q-${col}`} className="bg-gray-50 border-b p-2 text-center text-xs text-gray-600">{col.split('-')[1]}</div>
                        ))}
                        {engagements.map(eng => {
                          const {start, span} = spanCols(eng.startYear, eng.startQuarter, eng.endYear, eng.endQuarter);
                          return (
                            <React.Fragment key={`row-${eng.id}`}>
                              <div className="border-r p-2 text-sm truncate">
                                {eng.title}
                                <div className="text-xs text-gray-500">{eng.owner} • {eng.hours}h</div>
                              </div>
                              {timelineColumns.map((col, idx)=> (
                                <div key={`cell-${eng.id}-${col}`} className="border-b" style={{minHeight: 40}}>
                                  {idx===start && (
                                    <div
                                      className={`h-6 mt-2 mx-1 rounded text-xs flex items-center justify-center text-white ${
                                        eng.risk==='Critical'?'bg-rose-600':
                                        eng.risk==='High'?'bg-red-500':
                                        eng.risk==='Medium'?'bg-amber-500 text-black':'bg-green-500'
                                      }`}
                                      style={{gridColumnEnd:`span ${span}`}}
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
                    </div>
                    <div className="flex items-center gap-3 mt-3 text-xs text-gray-600">
                      <span className="inline-block h-3 w-3 rounded bg-rose-600"></span> Critical
                      <span className="inline-block h-3 w-3 rounded bg-red-500"></span> High
                      <span className="inline-block h-3 w-3 rounded bg-amber-500"></span> Medium
                      <span className="inline-block h-3 w-3 rounded bg-green-500"></span> Low
                    </div>
                  </CardContent>
                </Card>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Side Panel for Engagement */}
      {/* <Sheet open={openSheet} onOpenChange={setOpenSheet}>
        <SheetContent className="w-[640px] sm:w-[720px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{sheetMode==='view'?'View':'Edit'} Engagement</SheetTitle>
            <SheetDescription>Engagement details for {currentEngagement?.title}</SheetDescription>
          </SheetHeader>
          {currentEngagement && (
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-sm">Year</label>
                  <Input value={currentEngagement.year} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Quarter</label>
                  <Input value={currentEngagement.quarter} readOnly={sheetMode==='view'} />
                </div>
                <div className="col-span-2">
                  <label className="font-medium text-sm">Title</label>
                  <Input value={currentEngagement.title} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Owner</label>
                  <Input value={currentEngagement.owner} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Lead</label>
                  <Input value={currentEngagement.lead} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Planned Hours</label>
                  <Input value={currentEngagement.hours} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Risk</label>
                  <Input value={currentEngagement.risk} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Priority</label>
                  <Input value={currentEngagement.priority} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">Status</label>
                  <Input value={currentEngagement.status} readOnly={sheetMode==='view'} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-sm">Start (Year / Quarter)</label>
                  <Input value={`${currentEngagement.startYear} ${currentEngagement.startQuarter}`} readOnly={sheetMode==='view'} />
                </div>
                <div>
                  <label className="font-medium text-sm">End (Year / Quarter)</label>
                  <Input value={`${currentEngagement.endYear} ${currentEngagement.endQuarter}`} readOnly={sheetMode==='view'} />
                </div>
              </div>
              {sheetMode==='edit' && (
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={()=>setOpenSheet(false)}>Cancel</Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">Save</Button>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet> */}
    </div>
    </>

  );
}
