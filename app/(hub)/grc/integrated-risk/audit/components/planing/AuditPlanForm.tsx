// components/AuditPlanForm.tsx
"use client";

import { Button } from "@/components/common";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import YearPicker from "@/components/datesPicker/YearPicker";
import GlobalSelect from "@/components/globalSelect/GlobalSelect";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import usePlanningStore from "@/store/audit/planningStore";
import { useState } from "react";
import { BiFile } from "react-icons/bi";

export function AuditPlanForm() {
  const {currentPlan,setCurrentPlan} = usePlanningStore()

const [planType, setplanType] = useState('')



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
      <AccordionTrigger className="border-b-2 mb-3 border-border-strong">
      <div className="flex items-center gap-2"><BiFile size={20} />
        Overview
        </div>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-4 text-balance">
          <Card className="bg-color-page border-border-strong border rounded-lg shadow-sm">
            <CardContent>
              {/* Inputs */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                <GlobalSelect
                onChange={(value)=> setplanType(value)}
                placeholder="Select Plan Type"
                label="Plan Type"
                items={[{itemName: 'Strategic', value: 'strategic'},{itemName: 'Annual', value: 'annual'}]}
                 />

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
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4">


                {
                  planType === 'strategic' ?
                    <>
                    <YearPicker label="Start Year" start={2000} selectedYear={2000} yearsCount={10} setSelectedYear={(v)=> handleChange('field', v)} />

                    <YearPicker label="End Year" selectedYear={2000}  setSelectedYear={(v)=> handleChange('field', v)}/>
                    </>
                    :
                  <div className="flex flex-col gap-1">
                    <Label className="text-sm text-color-primary">Period</Label>
                    <Input
                    onChange={(e)=> handleChange("period", e.target.value)}
                      className="border-border-strong"
                      placeholder="YYYY-YYYY"
                      value={
                        currentPlan?.period || ''
                      }
                    />
                  </div>


                }



                  <div className="flex flex-col gap-1">
                    <Label className="text-sm text-color-primary">Last Updated</Label>
                    <Input
                      disabled
                      className="border-border-strong bg-bg-5"
                      placeholder="Oct 18, 2025"
                      value="Oct 18, 2025"
                    />
                  </div>
            </div>

                <div className="grid grid-cols-1 gap-4 mt-4">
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
              <div className="flex items-center justify-end gap-3 mt-4">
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
