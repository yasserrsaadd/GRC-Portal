"use client";

import React, { useEffect, useState } from "react";
import { ReusableTable } from "../common/ReusableTable";

import useToggleStore from "@/store/sharedStore";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import LoadingSpinner from "@/components/ui/LoadingSpinner";



export default function FindingsTable() {

  const {isToggled} = useToggleStore();
  const { addAlert} = useAlert();

  const [loading, setLoading] = useState(false);
  const [findingsData, setFindingsData] = useState([]);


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
            {
            loading && <LoadingSpinner/>
        }
    <ReusableTable data={findingsData || []} />
  </div>;
}
