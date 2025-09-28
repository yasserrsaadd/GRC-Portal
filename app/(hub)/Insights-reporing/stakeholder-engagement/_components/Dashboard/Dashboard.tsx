import DashboardCharts from "./DashboardCharts"
import IncidentStatics from "./IncidentStatics"
import Statics from "./Statics"

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

async function Dashboard() {
  // const {setLoading} = useGlobalLoadingStore()

  const response = await fetch(`${API_URL}/stakeholder-interactions/info`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${AUTH_TOKEN}`
    }
  })

  if (!response.ok) {
    throw new Error("Faild to fetch data")
  }
  const info = await response.json()
  // console.log(info);

  return (
    <>
      <Statics data={info} />
      <DashboardCharts data={info.monthlyInfo} />
      <IncidentStatics />
    </>
  )
}

export default Dashboard