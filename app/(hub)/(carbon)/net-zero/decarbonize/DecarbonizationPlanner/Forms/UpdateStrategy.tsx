"use client";

import Requests from "@/lib/api/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { AiFillEdit } from "react-icons/ai";

const priorityOptions = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
];

const impactUnitOptions = [
  { value: "KG", label: "Kilograms" },
  { value: "TON", label: "Tons" },
  { value: "L", label: "Liters" },
  { value: "UNIT", label: "Units" },
];

const currencyOptions = [
  { value: "USD", label: "USD" },
  { value: "EUR", label: "EUR" },
  { value: "GBP", label: "GBP" },
  { value: "JPY", label: "JPY" },
];

const paybackPeriodUnitOptions = [
  { value: "Day", label: "Day" },
  { value: "Week", label: "Week" },
  { value: "Month", label: "Month" },
  { value: "Year", label: "Year" },
];

const timelineOptions = [
  { value: "1 Month", label: "< 1 Month" },
  { value: "1 - 3 Months", label: "1 - 3 Months" },
  { value: "3 - 6 Months", label: "3 - 6 Months" },
  { value: "6 - 12 Months", label: "6 - 12 Months" },
  { value: "1 - 2 Years", label: "1 - 2 Years" },
  { value: "> 2 Years", label: "> 2 Years" },
];

interface Strategy {
  id: string | number;
  title?: string;
  scope?: string;
  reasoning?: string;
  priority?: string;
  impact?: number;
  impact_unit?: string;
  estimated_cost?: number;
  estimated_cost_currency?: string;
  payback_period?: number | string;
  payback_period_unit?: string;
  timeline?: string;
}

interface UpdateStrategyFormProps {
  strategie: Strategy;
  refetchData: () => void;
}

const UpdateStrategyForm: React.FC<UpdateStrategyFormProps> = ({
  strategie,
  refetchData,
}) => {
  const [opened, setOpened] = useState(false);

  const [title, setTitle] = useState(strategie?.title || "");
  const [scope, setScope] = useState(strategie?.scope || "");
  const [reasoning, setReasoning] = useState(strategie?.reasoning || "");
  const [priority, setPriority] = useState(strategie?.priority || "HIGH");
  const [impact, setImpact] = useState<number>(strategie?.impact ?? 0);
  const [impactUnit, setImpactUnit] = useState(
    strategie?.impact_unit || "KG"
  );
  const [estimatedCost, setEstimatedCost] = useState<number>(
    strategie?.estimated_cost ?? 0
  );
  const [estimatedCostCurrency, setEstimatedCostCurrency] = useState(
    strategie?.estimated_cost_currency || "USD"
  );
  const [paybackPeriod, setPaybackPeriod] = useState<string>(
    String(strategie?.payback_period ?? "0")
  );
  const [paybackPeriodUnit, setPaybackPeriodUnit] = useState(
    strategie?.payback_period_unit || "Year"
  );
  const [timeline, setTimeline] = useState(
    strategie?.timeline || "1 - 2 Years"
  );
  const [error, setError] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    setError("");

    const formData = {
      title,
      scope,
      reasoning,
      priority,
      impact,
      impact_unit: impactUnit,
      estimated_cost: estimatedCost,
      estimated_cost_currency: estimatedCostCurrency,
      payback_period: paybackPeriod,
      payback_period_unit: paybackPeriodUnit,
      timeline,
    };

    try {
    const res = await Requests.Decarbonization.updateStrategy({
      strategy_id: strategie.id,
      formData
    });
      refetchData();
      alert("Form submitted successfully!");
      setOpened(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setTitle(strategie?.title || "");
    setScope(strategie?.scope || "");
    setReasoning(strategie?.reasoning || "");
    setPriority(strategie?.priority || "HIGH");
    setImpact(strategie?.impact ?? 0);
    setImpactUnit(strategie?.impact_unit || "KG");
    setEstimatedCost(strategie?.estimated_cost ?? 0);
    setEstimatedCostCurrency(strategie?.estimated_cost_currency || "USD");
    setPaybackPeriod(String(strategie?.payback_period ?? "0"));
    setPaybackPeriodUnit(strategie?.payback_period_unit || "Year");
    setTimeline(strategie?.timeline || "1 - 2 Years");
  }, [strategie, opened]);

  return (
    <div>
      <Dialog open={opened} onOpenChange={setOpened}>
        <DialogTrigger asChild>
          <button
            title="Update Strategy"
            onClick={() => setOpened(true)}
            className="border-2 border-bg-5 w-9 h-9 rounded-lg flex justify-center items-center"
          >
            <AiFillEdit className="text-primary" size={19} />
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[50%] max-h-[90vh] overflow-y-auto outline-0 border-0">
          <DialogHeader>
            <DialogTitle>Update Strategy</DialogTitle>
          </DialogHeader>
          <div className="grid lg:grid-cols-2 gap-4 p-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                Title <span className="text-danger">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="scope">Scope</Label>
              <Input
                id="scope"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                placeholder="Enter scope"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reasoning">
                Reasoning <span className="text-danger">*</span>
              </Label>
              <Input
                id="reasoning"
                value={reasoning}
                onChange={(e) => setReasoning(e.target.value)}
                placeholder="Enter Reasoning"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">
                Priority <span className="text-danger">*</span>
              </Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="w-full" id="priority">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {priorityOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="impact">
                Impact <span className="text-danger">*</span>
              </Label>
              <Input
                id="impact"
                type="number"
                value={impact}
                onChange={(e) => setImpact(Number(e.target.value) || 0)}
                min={0}
                step={1}
                placeholder="Enter impact"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="impactUnit">
                Impact Unit <span className="text-danger">*</span>
              </Label>
              <Select value={impactUnit} onValueChange={setImpactUnit}>
                <SelectTrigger className="w-full" id="impactUnit">
                  <SelectValue placeholder="Select impact unit" />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {impactUnitOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="estimatedCost">
                Estimated Cost <span className="text-danger">*</span>
              </Label>
              <Input
                id="estimatedCost"
                type="number"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(Number(e.target.value) || 0)}
                min={0}
                step={0.1}
                placeholder="Enter estimated cost"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">
                Currency <span className="text-danger">*</span>
              </Label>
              <Select
                value={estimatedCostCurrency}
                onValueChange={setEstimatedCostCurrency}
              >
                <SelectTrigger className="w-full" id="currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {currencyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paybackPeriod">
                Payback Period <span className="text-danger">*</span>
              </Label>
              <Input
                id="paybackPeriod"
                type="number"
                value={paybackPeriod}
                onChange={(e) => setPaybackPeriod(e.target.value || "0")}
                min={0}
                step={0.1}
                placeholder="Enter payback period"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="paybackPeriodUnit">
                Payback Period Unit <span className="text-danger">*</span>
              </Label>
              <Select
                value={paybackPeriodUnit}
                onValueChange={setPaybackPeriodUnit}
              >
                <SelectTrigger className="w-full" id="paybackPeriodUnit">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {paybackPeriodUnitOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeline">
                Timeline <span className="text-danger">*</span>
              </Label>
              <Select value={timeline} onValueChange={setTimeline}>
                <SelectTrigger className="w-full" id="timeline">
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {timelineOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {error && (
              <div className="col-span-2 text-danger text-sm mt-2">
                {error}
              </div>
            )}

            <div className="col-span-2">
              <Button
                className="bg-primary text-text w-full"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? "Updating..." : "Update"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateStrategyForm;