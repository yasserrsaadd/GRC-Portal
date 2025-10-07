import React from 'react';
import StaticsSection from './StaticsSection';
import FeedbackTable from './FeedbackTable';
import FeedbackTrends from './FeedbackTrends';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

async function Feedback() {
  //fetch overview data
  const response = await fetch(`${API_URL}/feedbacks/overview`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error('Faild to fetch data');
  }
  const overview = await response.json();

  //fetch feedbacks data
  const feedbacksRes = await fetch(`${API_URL}/feedbacks`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error('Faild to fetch data');
  }
  const feedbacks = await feedbacksRes.json();

  return (
    <>
      <StaticsSection staticsData={overview} />
      <FeedbackTable feedbacks={feedbacks} />
      <FeedbackTrends trendsData={overview} />
    </>
  );
}

export default Feedback;
