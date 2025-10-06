"use client";
import Cap from "./cap";
import Overdue from "./overdue";




export default function Followup() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-12 gap-4">
        <Cap />
        <Overdue />
    </div>
  );
}
