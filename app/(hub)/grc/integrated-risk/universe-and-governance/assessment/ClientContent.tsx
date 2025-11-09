"use client";


import { Card } from "@/components/ui/card";
import ConnectedModules from "./components/ConnectedModules";
import IroAssessmentSection from "./components/IroAssessmentSection";
import RiskAppetiteZones from "./components/RiskAppetiteZones";
import RiskLevelMatrixGrid from "./components/RiskLevelMatrixGrid";
import RiskMatrixSection from "./components/RiskMatrixSection";


export default function ContentClient() {
return (
<div className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
      <Card className="p-0 overflow-hidden"><RiskMatrixSection /></Card>
      <Card className="p-0 overflow-hidden"><RiskLevelMatrixGrid /></Card>
      <Card className="p-0 overflow-hidden"><RiskAppetiteZones /></Card>
      <Card className="p-0 overflow-hidden"><IroAssessmentSection /></Card>
      <Card className="p-0 overflow-hidden"><ConnectedModules /></Card>
</div>
);
}