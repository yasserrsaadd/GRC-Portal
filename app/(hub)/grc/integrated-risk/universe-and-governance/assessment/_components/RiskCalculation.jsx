'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import RiskLevelMatrixTable from "./RiskLevelMatrixTable";
import RiskMatrixTable from "./RiskMatrixTable";

const RiskCalculation = () => {
  const [opened, setOpened] = useState(false);

  const [likelihood, setLikelihood] = useState({
    level1: [
      "Rare",
      "<10% chance of occurrence",
      "May occur only in exceptional circumstances",
    ],
    level2: [
      "Unlikely",
      "10-30% chance of occurrence",
      "Could occur at some time",
    ],
    level3: [
      "Possible",
      "30-60% chance of occurrence",
      "Might occur at some time",
    ],
    level4: [
      "Likely",
      "60-90% chance of occurrence",
      "Will probably occur in most circumstances",
    ],
    level5: [
      "Almost Certain",
      ">90% chance of occurrence",
      "Expected to occur in most circumstances",
    ],
  });

  const [impact, setImpact] = useState({
    level1: [
      "Insignificant",
      "Minimal financial loss (<$10,000)",
      "No reputational damage",
      "No regulatory implications",
      "No impact on stakeholder trust",
    ],
    level2: [
      "Minor",
      "Low financial loss ($10,000-$100,000)",
      "Limited reputational damage, local media coverage",
      "Minor regulatory breaches",
      "Slight impact on stakeholder trust",
    ],
    level3: [
      "Moderate",
      "Moderate financial loss ($100,000-$1M)",
      "Moderate reputational damage, national media coverage",
      "Moderate regulatory breaches, potential fines",
      "Moderate impact on stakeholder trust",
    ],
    level4: [
      "Major",
      "High financial loss ($1M-$10M)",
      "Significant reputational damage, international media coverage",
      "Significant regulatory breaches, substantial fines",
      "Significant impact on stakeholder trust",
    ],
    level5: [
      "Catastrophic",
      "Extreme financial loss (>$10M)",
      "Severe reputational damage, long-term international media coverage",
      "Severe regulatory breaches, potential for legal action or loss of license to operate",
      "Significant impact on stakeholder trust, potential loss of key stakeholders",
    ],
  });

  const handleLikelihoodChange = (e) => {
    setLikelihood({
      ...likelihood,
      [e.target.name]: e.target.value.split("\n"), // Split the input string into an array
    });
  };

  const handleImpactChange = (e) => {
    setImpact({
      ...impact,
      [e.target.name]: e.target.value.split("\n"), // Split the input string into an array
    });
  };

  const handleSave = () => {
    setOpened(false);
  };

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex flex-row justify-between my-4">
        <div>
          <h3 className="font-bold text-2xl">Risk Matrix</h3>
          <p className="font-semibold text-lg">
            Criteria of Likelihood and Impact
          </p>
        </div>
        <Button onClick={() => setOpened(true)} className="bg-[#07838F] text-white rounded-lg">
          Configure Data
        </Button>
      </div>

      <Dialog open={opened} onOpenChange={setOpened}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white dark:bg-[#3d3d3d]">
          <DialogHeader>
            <DialogTitle className="text-[#07838F] font-bold">
              Update Criteria of Likelihood and Impact
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col justify-center">
            <h2 className="font-bold mb-2">Likelihood</h2>
            {Object.keys(likelihood).map((level) => (
              <div key={level} className="flex items-start mb-4 gap-2">
                <Label className="w-1/6 font-medium text-right pt-2">
                  {level}
                </Label>

                <Textarea
                  className="flex-1"
                  name={level}
                  value={likelihood[level].join("\n")} // Join array into a multi-line string
                  onChange={handleLikelihoodChange}
                  placeholder={`Enter ${level} likelihood`}
                  rows={3}
                />
              </div>
            ))}

            <h2 className="font-bold mt-4 mb-2">Impact</h2>
            {Object.keys(impact).map((level) => (
              <div key={level} className="flex items-start mb-4 gap-2">
                <Label className="w-1/6 font-medium text-right pt-2">
                  {level}
                </Label>

                <Textarea
                  className="flex-1"
                  name={level}
                  value={impact[level].join("\n")} // Join array into a multi-line string
                  onChange={handleImpactChange}
                  placeholder={`Enter ${level} impact`}
                  rows={5}
                />
              </div>
            ))}

            <Button onClick={handleSave} className="mt-4 bg-[#07838F] text-white rounded-lg">
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <RiskMatrixTable likelihood={likelihood} impact={impact} />

      <div className="mt-6">
        <h3 className="font-semibold text-lg">Risk Level Matrix</h3>
        <p className="font-semibold text-sm mb-3">
          Risk Level = Impact value x Likelihood value
        </p>
        <RiskLevelMatrixTable />
      </div>
    </div>
  );
};

export default RiskCalculation;
