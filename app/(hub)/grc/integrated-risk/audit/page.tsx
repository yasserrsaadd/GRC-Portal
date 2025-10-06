import React from 'react'
import type { Metadata } from "next";
import AuditSystemSteps from './components/AuditSystemSteps'

export const metadata: Metadata = {
  title: "Audit System",
  description: "Audit System Steps and Workflow",
};

export default function page() {
  return (
    <div>
        <AuditSystemSteps />
    </div>
  )
}
