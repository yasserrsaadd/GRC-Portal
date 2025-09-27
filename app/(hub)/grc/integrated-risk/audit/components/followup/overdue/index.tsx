"use client";
import CapSummary from "./CapSummary";
import FollowUps from "./FollowUps";
import OverdueAlert from "./OverdueAlert";
import QuickActions from "./QuickActions";



export default function Overdue() {
  return (
    <div className="md:col-span-2 xl:col-span-3">
      <OverdueAlert />
      <FollowUps />
      <CapSummary />
      <QuickActions />
    </div>
  );
}
