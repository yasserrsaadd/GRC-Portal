"use client";

import { memo, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import {
    computeInherentScore,
    computeResidualScore,
    getRiskLevel,
    getRiskPalette,
    MAX_CONTROLS,
} from "../risk-utils";
import { useIroAssessmentStore } from "../use-iro-assessment-store";
import RiskSummaryCard from "./RiskSummaryCard";

interface ControlsSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const ControlsSlider = memo(function ControlsSlider({
  value,
  onChange,
}: ControlsSliderProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-medium text-muted-foreground">
        Controls
      </span>
      <input
        type="range"
        min={0}
        max={MAX_CONTROLS}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 flex-1 cursor-pointer rounded-full bg-amber-200"
      />
    </div>
  );
});

const RiskSummaryGrid = memo(function RiskSummaryGrid() {
  const { likelihood, impact, controls, setControls } = useIroAssessmentStore(
    useShallow((state) => ({
      likelihood: state.likelihood,
      impact: state.impact,
      controls: state.controls,
      setControls: state.setControls,
    }))
  );

  const inherentScore = useMemo(
    () => computeInherentScore(likelihood, impact),
    [likelihood, impact]
  );

  const residualScore = useMemo(
    () => computeResidualScore(inherentScore, controls),
    [inherentScore, controls]
  );

  const inherentLevel = useMemo(
    () => getRiskLevel(inherentScore),
    [inherentScore]
  );
  const residualLevel = useMemo(
    () => getRiskLevel(residualScore),
    [residualScore]
  );

  const inherentPalette = useMemo(
    () => getRiskPalette(inherentLevel),
    [inherentLevel]
  );
  const residualPalette = useMemo(
    () => getRiskPalette(residualLevel),
    [residualLevel]
  );

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <RiskSummaryCard
        variant="inherent"
        title="Inherent Risk (Before Controls)"
        subtitle={`Likelihood ${likelihood} × Impact ${impact}`}
        score={inherentScore}
        level={inherentLevel}
        palette={inherentPalette}
      />

      <RiskSummaryCard
        variant="residual"
        title="Residual Risk (After Controls)"
        subtitle={`Control Effectiveness: ${controls}/${MAX_CONTROLS}`}
        score={residualScore}
        level={residualLevel}
        palette={residualPalette}
        extra={
          <ControlsSlider
            value={controls}
            onChange={setControls}
          />
        }
      />
    </div>
  );
});

export default RiskSummaryGrid;
