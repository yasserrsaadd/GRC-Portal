// components/AuditPlanForm.tsx
"use client";

import { AiOutlineSave } from "react-icons/ai";
import { BiFile } from "react-icons/bi";
import { MdOutlineFileDownload } from "react-icons/md";

import GlobalSelect from "@/components/globalSelect/GlobalSelect";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import usePlanningStore from "@/store/audit/planningStore";
import useToggleStore from "@/store/sharedStore";
import { useCallback, useEffect, useState } from "react";

type Owner = {
  id: string;
  name: string;
};


export function AuditPlanForm() {
  const { toggle } = useToggleStore()
  const { addAlert } = useAlert();

  const { currentPlan, setCurrentPlan,isPlanNull } = usePlanningStore()
  console.log("🚀 ~ AuditPlanForm ~ currentPlan:", currentPlan)

  const handleChange = (field: string, value: any) => {
    if (!currentPlan) return;

    setCurrentPlan({
      ...currentPlan,
      [field]: value,
    });
  };


  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState('');


  const getAllOwners = useCallback(async () => {
    setLoading('fetch');
    try {
      const response = await Requests.Audit.generalGet("/suggestions/users");
      setOwners(response || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading('');
    }
  }, []);

  const submitPlan = useCallback(async () => {

    // Validate currentPlan period
    if (!currentPlan?.period || !/^\d{4}(-\d{4})?$/.test(currentPlan.period.trim())) {
      addAlert({
        type: 'error',
        title: 'Invalid Period',
        description: 'Please enter a valid period in the format "YYYY" or "YYYY-YYYY" (e.g., "2024" or "2024-2025").',
        duration:5000
      });
      return;
    }


    setLoading('submit');
    try {
      if (!currentPlan) {
        addAlert({
          type: 'error',
          title: 'Plan Creation Failed',
          description: 'No current plan data to submit.',
          duration:5000
        });
        setLoading('');
        return;
      }

      // Build a payload omitting fields that the API should not receive (like nested owner or code/id)
      const {
        created_at,
        updated_at,
        owner,
        code,
        id,
        ...planPayload
      } = currentPlan;

      // Attach owner_id from owner sub-object if possible
      if (owner && owner.id) {
        planPayload.owner_id = owner.id;
      }

      const res = await Requests.Audit.createPlan(planPayload);
      if (res == null) {
        addAlert({
          type: 'error',
          title: 'Plan Creation Failed',
          description: 'Failed to create audit plan. Please try again.',
          duration:5000
        });
      } else {
        addAlert({
          type: 'success',
          title: 'Plan Created',
          description: 'Audit plan created successfully.',
          duration:5000
        });
        toggle();
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading('');
    }
  }, [currentPlan, addAlert, toggle]);

  const updateCurrentPlan = async () => {
    if (!currentPlan || currentPlan.id === '' || currentPlan.id === undefined) return;
    setLoading('submit');
    try {
      // Prepare payload by omitting fields: created_at, updated_at, owner, code
      // Destructure to omit fields, then add owner_id explicitly if owner exists
      const {
        created_at,
        updated_at,
        owner,
        code,
        id,
        ...planUpdatePayload
      } = currentPlan;

      // Attach owner_id from owner sub-object if possible
      if (owner && owner.id) {
        planUpdatePayload.owner_id = owner.id;
      }

      const res = await Requests.Audit.updatePlan(planUpdatePayload, currentPlan.id as string | number);
      console.log("🚀 ~ updateCurrentPlan ~ res:", res)

      if (res == null) {
        addAlert({
          type: 'error',
          title: 'Plan Update Failed',
          description: 'Failed to update audit plan. Please try again.',
          duration:5000
        });
      } else {
        addAlert({
          type: 'success',
          title: 'Plan Updated',
          description: 'Audit plan updated successfully.',
          duration:5000
        });
        toggle();
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading('');
    }
  }

  useEffect(() => {
    getAllOwners();
  }, [getAllOwners]);





  return (
    <Accordion
      type="single"
      collapsible
      className="w-full border-2 border-border-strong rounded-lg p-2"
      defaultValue="item-1"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger className="mb-3">
          <div className="flex items-center gap-2"><BiFile size={20} />
            Overview
          </div>
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <div className="p-2">
            <>
              {/* Inputs */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-2">Plan Name</Label>
                  <Input
                    placeholder="Plan Name"
                    className="border-border-strong focus:border-none border outline-none focus:outline-none"
                    value={currentPlan?.name || ""}
                    onChange={e => handleChange("name", e.target.value)}
                  />
                </div>


                <div className="flex flex-col gap-1">
                  <GlobalSelect
                    label="Plan Owner"
                    placeholder="Select owner..."
                    items={owners.map(o => ({ itemName: o.name, value: String(o.id) }))}
                    value={String(currentPlan?.owner?.id) || ''}
                    onChange={(val) => handleChange("owner", {id: Number(val)})}
                    disabled={loading == 'fetch'}
                    loading={loading == 'fetch'}
                  />
                </div>


                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-2">Period <span className="text-xs text-accent-foreground">(YYYY-YYYY ex: 2024 or 2024-2025)</span></Label>
                  <Input
                    onChange={(e) => handleChange("period", e.target.value)}
                    className="border-border-strong"
                    placeholder="YYYY-YYYY ex: 2024-2025"
                    value={
                      currentPlan?.period || ''
                    }
                  />
                </div>


                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-2">Last Updated</Label>
                  <Input
                    disabled
                    className="border-border-strong bg-bg-5"
                    placeholder="Oct 18, 2025"
                    // value="Oct 18, 2025"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 gap-4 mt-4">
                <div className="flex flex-col gap-1">
                  <Label className="text-sm font-semibold mb-2">
                    Plan Objectives
                  </Label>
                  <Textarea
                  value={currentPlan?.objectives || ''}
                  onChange={(e) => handleChange("objectives", e.target.value)}
                    placeholder="Summarize key objectives for the plan"
                    className="h-20 resize-none border-border-strong"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-sm font-semibold mb-2">
                    Methodology Summary
                  </Label>
                  <Textarea
                  value={currentPlan?.summary || ''}
                  onChange={(e) => handleChange("summary", e.target.value)}
                    placeholder="Describe how risk and strategy drive the plan"
                    className="h-20 resize-none border-border-strong"
                  />
                </div>
              </div>
              {/* Stats */}

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 mt-4">
                <Button onClick={
                  currentPlan?.id ? updateCurrentPlan : submitPlan
                } disabled={loading == 'submit'} className={` ${loading == 'submit' ? 'bg-success-muted' : 'bg-primary'} text-white gap-2 flex items-center`}>
                  <AiOutlineSave />
                  {currentPlan?.id !== '' ? 'Save' : 'Create Plan'} {loading == 'submit' && <Spinner />}
                </Button>
                <Button className="bg-bg-1 border gap-2 border-border-muted flex items-center text-primary">
                <MdOutlineFileDownload size={20}/>
                  Export
                  </Button>
              </div>
            </>
          </div>

        </AccordionContent>
      </AccordionItem>

    </Accordion>
  );
}
