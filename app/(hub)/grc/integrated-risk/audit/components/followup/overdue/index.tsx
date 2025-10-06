"use client";
import axios from "axios";
import { API_AUDIT, NEXT_PUBLIC_API_TOKEN } from "../cap/QuickCapAssignment";
import CapSummary from "./CapSummary";
import FollowUps from "./FollowUps";
import OverdueAlert from "./OverdueAlert";
import QuickActions from "./QuickActions";
import { useEffect, useState } from "react";



export default function Overdue() {
  const [getLoading, setGetLoading] = useState(false);
  interface FollowUpDetails {
    all: number;
    due_this_week: number;
    high_priority: number;
    in_progress: number;
    overdue: number;
  }

  const [followUpDetails, setFollowUpDetails] = useState<FollowUpDetails>({
    all: 0,
    due_this_week: 0,
    high_priority: 0,
    in_progress: 0,
    overdue: 0,
  });
  console.log("🚀 ~ Overdue ~ followUpDetails:", followUpDetails)

  const getRemediation = async () => {
    setGetLoading(true);
    try {
      const res = await axios.get(`${API_AUDIT}/remediations`, {
        headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
      });
      console.log("🚀 ~ getRemediation ~ res:", res);
      setFollowUpDetails(res.data.summary);
    } catch (er) {
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
      alert("An error occurred. Please try again.");
    } finally {
      setGetLoading(false);
    }
  };

  useEffect(() => {
    getRemediation();
  }
    , []);

  return (
    <div className="md:col-span-2 xl:col-span-3 space-y-4">
      <OverdueAlert />
      <FollowUps />
      <CapSummary summary={followUpDetails} />
      <QuickActions />
    </div>
  );
}
