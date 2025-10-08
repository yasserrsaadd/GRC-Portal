import type { Metadata } from "next";
import React from 'react'
import AuditSystemSteps from './components/AuditSystemSteps'

export default function AuditSystem() {
  return (
    <div className='w-full'>
      <AuditSystemSteps />
    </div>
  )
}
