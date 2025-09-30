import IncidentsTable from "./IncidentsTable";

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

async function Incidents() {

  //fetch incidents data
  const response = await fetch(`${API_URL}/stakeholder-interactions/incidents`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${AUTH_TOKEN}`
    }
  })

  if (!response.ok) {
    throw new Error("Faild to fetch data")
  }
  const incidents = await response.json()

  console.log(incidents);
  

  return (
    <IncidentsTable incidents={incidents}/>
  )
}

export default Incidents