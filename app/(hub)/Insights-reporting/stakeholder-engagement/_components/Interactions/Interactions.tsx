import InteractionsTable from './InteractionsTable';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

async function Interactions() {
  //fetch interactions data
  const response = await fetch(`${API_URL}/stakeholder-interactions`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error('Faild to fetch data');
  }
  const interactions = await response.json();

  return (
    <div>
      <InteractionsTable interactions={interactions} />
    </div>
  );
}

export default Interactions;
