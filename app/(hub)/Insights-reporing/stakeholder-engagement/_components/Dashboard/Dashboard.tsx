import DashboardCharts from "./DashboardCharts"
import IncidentStatics from "./IncidentStatics"
import Statics from "./Statics"

function Dashboard() {
  return (
    <>
      <Statics />
      <DashboardCharts />
      <IncidentStatics />
    </>
  )
}

export default Dashboard