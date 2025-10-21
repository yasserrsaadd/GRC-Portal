import AIvsDataDashboards from './AIvsDataDashboards'
import CompletedAudits from './CompletedAudits'
import Utilization from './Utilization'

export default function PowerBIIntegration() {
  return (
    <>
      <CompletedAudits />
      <Utilization />
      <AIvsDataDashboards />

    </>
  )
}

