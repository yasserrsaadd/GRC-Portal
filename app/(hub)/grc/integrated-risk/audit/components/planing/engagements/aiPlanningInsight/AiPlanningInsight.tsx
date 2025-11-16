'use client'
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import usePlanningStore from "@/store/audit/planningStore";
import useToggleStore from "@/store/sharedStore";
import { memo, useCallback, useEffect, useMemo, useState } from "react";

// Type definitions
interface Engagement {
  name: string;
  scope: string;
  risk_level: number;
  predicted_effort_days: number;
  required_skills?: string[];
  frameworks?: string[];
  objectives?: string;
}

interface SelectedEngagement extends Engagement {
  index: number;
}

interface PopupAiProps {
  // opened: boolean;
  // close: () => void;
  planId: string | number;
  refetchData: () => void;
}

interface EngagementCardProps {
  eng: Engagement;
  isSelected: boolean;
  onToggle: (eng: Engagement, index: number) => void;
  index: number;
}

const getUniqueKey = (eng: Engagement): string =>
  `${eng.name}-${eng.scope}-${eng.risk_level}-${eng.predicted_effort_days}`;

const EngagementCard = memo<EngagementCardProps>(function EngagementCard({
  eng,
  isSelected,
  onToggle,
  index,
}) {
  return (
    <Card
      className={`cursor-pointer transition-colors ${
        isSelected ? "border-2 border-primary bg-primary/50" : ""
      }`}
      onClick={() => onToggle(eng, index)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onToggle(eng, index)}
            onClick={(e) => e.stopPropagation()}
            className="mt-1"
          />
          <div className="flex-1 space-y-2">
            <p className="font-bold">
              {eng.name}{" "}
              <span className="text-sm">({eng.scope})</span>
            </p>

            <div className="flex flex-wrap gap-4">
              <span className="text-sm">
                Risk: {eng.risk_level}/5
              </span>
              <span className="text-sm">
                Effort: {eng.predicted_effort_days}d
              </span>
            </div>

            {eng.required_skills && eng.required_skills.length > 0 && (
              <p className="text-sm">
                Skills: {eng.required_skills.join(", ")}
              </p>
            )}

            {eng.frameworks && eng.frameworks.length > 0 && (
              <p className="text-sm">
                Frameworks: {eng.frameworks.join(", ")}
              </p>
            )}

            {eng.objectives && (
              <p className="text-xs">{eng.objectives}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

export default function AiPlanningInsight() {
  const { currentPlan,isPlanNull} = usePlanningStore()
  console.log("🚀 ~ AiPlanningInsight ~ currentPlan:", currentPlan)
  
  
  const { toggle } = useToggleStore();
  

  const { addAlert } = useAlert();
  const [selected, setSelected] = useState<SelectedEngagement[]>([]);
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [general_insights, setGeneralInsights] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const toggleSelect = useCallback((eng: Engagement, index: number) => {
    setSelected((prev) => {
      const exists = prev.findIndex((item) => item.index === index) !== -1;
      if (exists) {
        return prev.filter((item) => item.index !== index);
      } else {
        return [...prev, { ...eng, index }];
      }
    });
  }, []);

  const handleOnClose = useCallback(() => {
    setSelected([]);
    close();
  }, [close]);

  const totalEffort = useMemo(() => {
    return selected.reduce(
      (acc, eng) => acc + (eng?.predicted_effort_days || 0),
      0
    );
  }, [selected]);

  const handleGetAi = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await Requests.Audit.getAiInsights();
      setEngagements(res?.suggestions || []);
      setGeneralInsights(res?.general_insights || "");
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
   handleGetAi();
  }, [handleGetAi]);

  const handleCreateEngagements = async () => {
    if(!currentPlan?.id){
      addAlert?.({
        type: "error",
        title: "Error",
        description: "Select Plan First",
        duration: 5000
      });
      return
    }
    try {
      setIsSubmitting(true);
      const selectedEngagements = selected;
      const res = await Requests.Audit.createEngagementWithAISuggestion({
        suggestions: selectedEngagements,
        plan_id: currentPlan?.id,
      });
      if(res){
        addAlert?.({
          type: "success",
          title: "Success",
          description: "Engagements added successfully",
          duration: 5000
        });
        toggle()
        handleOnClose();

      }else {
        addAlert?.({
          type: "error",
          title: "Error",
          description: "Something went wrong. Please try again",
          duration: 5000
        });
      }
    } catch (err) {
      console.error(err);
      addAlert?.({
        type: "error",
        title: "Error",
        description: "Something went wrong. Please try again",
        duration: 5000
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Remove Dialog: render as normal div, always mounted if opened

  return (
    <div className="max-w-4xl border border-border-strong rounded-lg shadow-lg p-0">
      <div className="border-b pb-4 px-6 pt-6">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold ">
          AI Insights for Planning
        </h2>
      </div>

      <div className="px-6">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <Spinner />
          </div>
        ) : (
          <div className="space-y-6 py-4">
            {/* General Insights */}
            <div className=" space-y-2">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold">
                General Insights
              </h3>
              <p className="text-sm font-normal">{general_insights}</p>
            </div>

            {/* Engagements */}
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium">
                Proposed Engagements
              </h3>

              {engagements.length > 0 ? (
                <div className="space-y-3">
                  {engagements.map((eng, index) => (
                    <EngagementCard
                      key={index}
                      eng={eng}
                      isSelected={selected.some((item) => item.index === index)}
                      onToggle={() => toggleSelect(eng, index)}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No engagements available
                </p>
              )}
            </div>

            {/* Summary */}
            <div className="">
              <p>
                Selected Effort:{" "}
                <span className="font-bold">{totalEffort}</span> days • Capacity
                Available: <span className="font-bold">1000</span> days
              </p>
            </div>

            {/* Actions */}
            <div className="flex justify-end pt-4 border-t">
              {!currentPlan?.id && <p className="text-xl text-danger mr-auto self-center">Please create or select a plan to add engagements.</p>}
              <Button
                disabled={selected.length === 0 || isSubmitting}
                onClick={handleCreateEngagements}
                className=""
              >
                {isSubmitting ? (
                  <>
                    <Spinner className="mr-2" />
                  </>
                ) : (
                  "Add Selected Engagements"
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}