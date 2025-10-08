"use client";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Requests from "@/lib/api";
import { useEffect, useState } from "react";
import CapSummary from "./CapSummary";
import FollowUps from "./FollowUps";
import OverdueAlert from "./OverdueAlert";
import QuickActions from "./QuickActions";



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

  const [remediations, setRemediations] = useState<any[]>([]);

  const [dueMonth, setDueMonth] = useState<any[]>([]);

  const getRemediation = async () => {
    setGetLoading(true);
    try {
      const res = await Requests.Audit.getRemediation('');
      setFollowUpDetails(res.summary);
    } catch (er) {
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
      alert("An error occurred. Please try again.");
    } finally {
      setGetLoading(false);
    }
  };

  const getOverdue = async () => {
    setGetLoading(true);
    try {
      const res = await Requests.Audit.getRemediation('/overdue');
      console.log("🚀 ~ getRemediation ~ res:", res);
      setRemediations(res.remediations);
    } catch (er) {
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setGetLoading(false);
    }
  };

  const getdueThisMonth = async () => {
    setGetLoading(true);
    try {
      const res = await Requests.Audit.getRemediation('/due-this-month');
      console.log("🚀 ~ getRemediation ~ res:", res);
      setDueMonth(res.remediations);
    } catch (er) {
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setGetLoading(false);
    }
  };


  useEffect(() => {
    getdueThisMonth()
    getOverdue();
    getRemediation();
  }
    , []);

  return (
    <div className="md:col-span-2 xl:col-span-3 space-y-4">
      <OverdueAlert remediations={remediations}/>
      {getLoading && <LoadingSpinner />}
      <FollowUps followUps={dueMonth} />
      {getLoading && <LoadingSpinner />}

      <CapSummary summary={followUpDetails} />
      <QuickActions />
    </div>
  );
}
