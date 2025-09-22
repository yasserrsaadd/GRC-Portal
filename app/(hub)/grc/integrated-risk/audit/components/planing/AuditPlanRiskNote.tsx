"use client";
import { FiCheckSquare } from "react-icons/fi";
export function AuditPlanRiskNote() {
  return (
    <div className="border border-color-default bg-color-page rounded-md p-3 mt-4">
      <p className="text-sm text-color-primary">
        <strong className="flex items-center gap-x-2"><FiCheckSquare/> Risk Assessment & Prioritization</strong>
        Based on enterprise risk assessment, focus areas include: Cybersecurity
        (Critical), Third-party risk (High), Regulatory compliance (High),
        Financial controls (Medium). Risk universe updated quarterly with
        business stakeholders.
      </p>
    </div>
  );
}
