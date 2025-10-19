"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { FiFilter } from "react-icons/fi";

import { Card, CardContent } from "@/components/ui/card";
import { Edit, Eye, Trash2 } from "lucide-react";
import { useState } from "react";
export function EngagementsTable() {


  // Dummy data for engagements (can be replaced with real API/data source)
  const [engagements, setEngagements] = useState([
    {
      id: 1,
      year: 2024,
      quarter: "Q2",
      title: "Finance Auditing",
      risk: "High",
      owner: "Alice",
      hours: 70,
      priority: "High",
      lead: "Bob",
      status: "Planned",
    },
    {
      id: 2,
      year: 2024,
      quarter: "Q3",
      title: "IT Review",
      risk: "Critical",
      owner: "Charlie",
      hours: 60,
      priority: "Critical",
      lead: "Dana",
      status: "In Progress",
    }
    // Add more dummy engagements as needed
  ]);

  const [engagementsView, setEngagementsView] = useState<"table" | "timeline">("table");

  return (
    <Accordion
    type="single"
    collapsible
    className="w-full"
    defaultValue="engagements"
  >
<AccordionItem value="engagements" className="border-border-strong border-b-2 mb-3">
<AccordionTrigger>Engagements (Multi-Year)</AccordionTrigger>
<AccordionContent>
  <div className="flex items-center justify-between mb-3">
    <div className="flex gap-2">
      <Badge className="bg-green-500 text-white">{Math.min(1,2)}/{1} High Risks Covered</Badge>
      <Badge className="bg-yellow-400 text-black">{'uncoveredCritical'} Critical Risks Unaddressed</Badge>
    </div>
    <div className="flex gap-2">
      <Button
        onClick={() => setEngagementsView('table')}
        className={
          engagementsView === "table"
            ? "bg-primary"
            : "bg-section border border-border-strong"
        }
      >
        Table
      </Button>
      <Button
        onClick={() => setEngagementsView('timeline')}
        className={
          engagementsView === "timeline"
            ? "bg-primary"
            : "bg-section border border-border-strong"
        }
      >
        Timeline
      </Button>
      <Button className="flex items-center gap-1 bg-section border border-border-strong"><FiFilter className="h-4 w-4"/>Filter</Button>
    </div>
  </div>

  {engagementsView==='table' && (
    <Card className="shadow-sm">
      <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-section sticky top-0">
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
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {engagements.map(eng => (
                <TableRow key={eng.id} className="">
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
                  <TableCell className="flex gap-1 justify-end">
                    <Button size="icon" variant="ghost"><Eye size={16}/></Button>
                    <Button size="icon" variant="ghost"><Edit size={16}/></Button>
                    <Button size="icon" variant="ghost" className="text-red-600"><Trash2 size={16}/></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
      </CardContent>
    </Card>
  )}

  {engagementsView==='timeline' && (
    <Card className="shadow-sm">
      <CardContent className="p-4">
        <div className="border rounded">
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
  );
}
