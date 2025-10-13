// components/AuditPlanForm.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AuditPlanActions } from "./AuditPlanActions";
import { AuditPlanInsights } from "./AuditPlanInsights";
import { AuditPlanRiskNote } from "./AuditPlanRiskNote";

export function AuditPlanForm() {
  return (
    <Card className="mt-6 bg-color-page border rounded-lg shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between mb-2">
        <CardTitle className="text-2xl font-bold text-link">
          Risk-Based Periodic Audit Plan
        </CardTitle>
        <AuditPlanInsights />
      </CardHeader>

      <CardContent>
        {/* Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <Label className="text-sm text-color-primary border-focus">Plan Year/s</Label>
            <Select defaultValue="2025" >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent className="">
                <SelectItem value="2025">Plan Year 2025</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1">
            <Label className="text-sm text-color-primary">Plan Name</Label>
            <Input placeholder="Plan Name" className="border-focus focus:border-none border outline-none focus:outline-none"/>
          </div>
        </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative">
            <Label className="text-sm text-color-primary">
            Executive Summary & Objectives
          </Label>
          <Textarea placeholder="Executive Summary & Objectives" className="h-20 resize-none border-focus" />
            </div>
              {/* Capacity Planning */}
          <div className="w-full">
          <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
            <Label className="text-sm text-color-primary">Employees (FTE)</Label>
            <Input type="number" placeholder="Employees e.g. 1" className="border-focus"/>
          </div>
          <div className="flex flex-col gap-1">
            <Label className="text-sm text-color-primary">Annual Hours</Label>
            <Input type="number" placeholder="Annual Hours e.g. 200" className="border-focus"/>
          </div>
          </div>

          <div className="flex flex-col gap-1 w-full mt-2">
            <Label className="text-sm text-color-primary">Planned Days</Label>
            <Input type="text" placeholder="Planned: 150 days" className="w-full border-focus"/>
          </div>
        </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <Card className="border border-focus rounded-md p-4 text-center">
            <p className="text-lg font-semibold">0.0 %</p>
            <p className="text-sm text-color-primary">Utilization</p>
          </Card>
          <Card className="border border-focus rounded-md p-4 text-center">
            <p className="text-lg font-semibold">0</p>
            <p className="text-sm text-color-primary">Buffer Hours</p>
          </Card>
        </div>

        {/* Method + Strategic Alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-1">
            <Label className="text-sm text-color-primary">Method</Label>
            <Select defaultValue="risk">
              <SelectTrigger className="border-focus">
                <SelectValue placeholder="Select Method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risk">Risk-Based (IIA Std 9.4)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1">
            <Label className="text-sm text-color-primary">
              Strategic Alignment / KRIs
            </Label>
            <Input type="text" placeholder="Enter Strategic Alignment" className="border-focus"/>
          </div>
        </div>

        {/* Risk Note */}
        <div className="mt-4">
          <AuditPlanRiskNote />
        </div>

        {/* Actions */}
        <div className="mt-4">
          <AuditPlanActions />
        </div>
      </CardContent>
    </Card>
  );
}
