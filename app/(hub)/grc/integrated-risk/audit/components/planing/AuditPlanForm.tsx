// components/AuditPlanForm.tsx
"use client";

import { Button } from "@/components/common";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import usePlanningStore from "@/store/audit/planningStore";

export function AuditPlanForm() {
  const {currentPlan,setCurrentPlan} = usePlanningStore()


  // INSERT_YOUR_CODE
  const handleChange = (field: string, value: any) => {
    if (!currentPlan) return;
    setCurrentPlan({
      ...currentPlan,
      [field]: value,
    });
  };


  return (
    <Accordion
    type="single"
    collapsible
    className="w-full"
    defaultValue="item-1"
  >
    <AccordionItem value="item-1">
      <AccordionTrigger className="border-b-2 mb-3 border-border-strong">Overview</AccordionTrigger>
      <AccordionContent className="flex flex-col gap-4 text-balance">
          <Card className="bg-color-page border-border-strong border rounded-lg shadow-sm">
            <CardContent>
              {/* Inputs */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

                <div className="flex flex-col gap-1">
                  <Label className="text-sm text-color-primary">Plan Name</Label>
                  <Input
                    placeholder="Plan Name"
                    className="border-border-strong focus:border-none border outline-none focus:outline-none"
                    value={currentPlan?.name || ""}
                    onChange={e => handleChange("name", e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-sm text-color-primary">Plan Owner</Label>
                  <Input
                    placeholder="Plan Owner"
                    className="border-border-strong focus:border-none border outline-none focus:outline-none"
                    value={currentPlan?.kris || ""}
                    onChange={e => handleChange("kris", e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-sm text-color-primary">Start Year</Label>
                  <Input
                    type="number"
                    min="1900"
                    max="2100"
                    step="1"
                    className="border-border-strong"
                    placeholder="YYYY"
                    value={currentPlan?.year || ""}
                    onChange={e => handleChange("year", Number(e.target.value))}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-sm text-color-primary">End Year</Label>
                  <Input
                    type="number"
                    min="1900"
                    max="2100"
                    step="1"
                    className="border-border-strong"
                    placeholder="YYYY"
                    value={
                      currentPlan?.year
                        ? Number(currentPlan.year) + 1
                        : ""
                    }
                    onChange={e =>
                      // Since we only have one year field, update start year accordingly
                      handleChange("year", Number(e.target.value) - 1)
                    }
                  />
                </div>
              </div>

                <div className="mt-4 grid grid-cols-1 gap-6">
                  <div className="flex flex-col gap-1">
                    <Label className="text-sm font-semibold text-color-primary">
                      Plan Objectives
                    </Label>
                    <Textarea
                      placeholder="Summarize key objectives for the plan"
                      className="h-20 resize-none border-border-strong"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <Label className="text-sm font-semibold text-color-primary">
                      Methodology Summary
                    </Label>
                    <Textarea
                      placeholder="Describe how risk and strategy drive the plan"
                      className="h-20 resize-none border-border-strong"
                    />
                  </div>
                </div>
              {/* Stats */}

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 mt-6">
            <Button className="bg-primary text-color-primary">Save</Button>
            <Button className="bg-primary text-color-primary">Duplicate</Button>
          </div>
            </CardContent>
          </Card>

      </AccordionContent>
    </AccordionItem>

  </Accordion>
  );
}
