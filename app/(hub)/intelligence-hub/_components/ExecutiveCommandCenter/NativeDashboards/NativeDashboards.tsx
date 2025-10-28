import React from 'react'
import OverView from '../AIvsDataDashboards/OverView'
import CriticalAlerts from '../AIvsDataDashboards/CriticalAlerts'
import RiskExposureSummary from '../AIvsDataDashboards/RiskExposureSummary'
import KeyMetrics from '../AIvsDataDashboards/KeyMetrics'

export default function NativeDashboards() {
  return (
    <>
    <div className="flex flex-col gap-5">
      <div className="flex max-md:flex-col justify-between gap-4">
         <OverView/>
        <CriticalAlerts />
        
      </div>
      <div className="flex max-md:flex-col justify-between gap-4">
       <KeyMetrics />
        <RiskExposureSummary />
        
      </div>
      </div>

    </>
  )
}
