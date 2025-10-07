"use client";

import React, { useEffect, useState } from "react";
import { ReusableTable } from "../common/ReusableTable";
import { Badge } from "@/components/ui/badge";

import useToggleStore from "@/store/sharedStore";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";


type Finding = {
  id: string;
  engagement: string;
  description: string;
  owner: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Closed";
  due: string;
  age: number;
};

const mockData: Finding[] = [
  {
    id: "FIND-2025-01",
    engagement: "Audit 1",
    description: "Access reviews not automated",
    owner: "alex@company.com",
    priority: "High",
    status: "Open",
    due: "2025-03-30",
    age: 120,
  },
  {
    id: "FIND-2025-02",
    engagement: "Audit 2",
    description: "Critical apps not reviewed",
    owner: "jane@company.com",
    priority: "Medium",
    status: "In Progress",
    due: "2025-04-10",
    age: 60,
  },
];

export default function FindingsTable() {

  const {isToggled} = useToggleStore();
  const { addAlert} = useAlert();

  const [loading, setLoading] = useState(false);
  const [findingsData, setFindingsData] = useState([]);
  console.log("🚀 ~ findingsData:", findingsData)


  useEffect(() => {
    const getFindings = async () => {
      setLoading(true);
      try {
        const findings = await Requests.Audit.getFinings();
        setFindingsData(findings.findings);
      } catch (error) {
        console.error("Error tagColleaguesOptions:", error);
      }finally {
        setLoading(false);
      }
    };

    getFindings();
  }, [isToggled]);

  return <div className="mt-10">
    <ReusableTable data={findingsData || []} />
  </div>;
}
