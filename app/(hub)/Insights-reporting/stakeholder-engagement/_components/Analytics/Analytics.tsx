import FeedbacksCharts from './FeedbacksCharts';
import DistributionCharts from './DistributionCharts';
import SentimentTrend from './SentimentTrend';
import StaticsCards from './StaticsCards';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

async function Analytics() {
  //fetch info data
  const response = await fetch(`${API_URL}/stakeholder-interactions/analysis`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error('Faild to fetch data');
  }
  const data = await response.json();

  return (
    <>
      <FeedbacksCharts />
      <DistributionCharts data={data} />
      <SentimentTrend />
      <StaticsCards />
    </>
  );
}

export default Analytics;
