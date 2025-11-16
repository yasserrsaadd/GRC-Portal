'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { AIIcon } from "@/public/assets/icons";
import Cookies from "js-cookie";
import { useState } from "react";
import MilestonesPopUp from "./MilestonesPopUp";

export default function Milestones() {
  const [opened, setOpened] = useState(false);
  const milestones = [
    {
      id: 1,
      phase: 'Phase 1: Assessment Complete',
      status: 'Completed',
      targetDate: '2025-03-15'
    },
    {
      id: 2,
      phase: 'Phase 2: System Selection',
      status: 'Completed',
      targetDate: '2025-06-30'
    },
    {
      id: 3,
      phase: 'Phase 3: Implementation',
      status: 'In Progress',
      targetDate: '2025-09-15'
    },
    {
      id: 4,
      phase: 'Phase 4: Go Live',
      status: 'Pending',
      targetDate: '2025-12-31'
    }
  ];
  const [Data, setData] = useState(milestones)
  const [loading, setLoading] = useState(false)
  const GeneratewithAI = async () => {
    const token = Cookies.get("level_user_token");
    if (!token) {
      throw new Error("Token not found");
    }
    const body = {
      "processor": "strategy_management_milestones",
      "resources": {
        "org_info": {
          "company_name": "test comp",
          "annual_revenue_total": 1000
        },
        "recent_data": milestones
      }
    }
    try {
      setLoading(true)
      const response = await fetch(
        "https://gen-ai0-staging.azurewebsites.net/process_request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );


      const data = await response.json();

      setData(data?.ai_response?.milestones)
      // setSortedData(data?.ai_response?.strategies)
      console.log(data);

    } catch (error) {
      setLoading(false)
      console.error("[handleEnhanceAnswer] Error fetching AI response:", error);
    } finally {
      setLoading(false)
    }

  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Project Milestones</h2>
        <div className="flex gap-3">
          <Button
            className="bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white hover:opacity-90"
            disabled={loading}
            onClick={GeneratewithAI}
          >
            <AIIcon className="cursor-pointer me-2" />
            Generate with AI
          </Button>
          <Button onClick={() => setOpened(true)} disabled={loading}>
            Add Milestone
          </Button>
        </div>
      </div>

      {/* Milestone List */}
      {loading ? <Spinner className="size-8" /> :
        <div className="space-y-4">
          {(Data)?.map((milestone, idx) => (
            <Card
              key={milestone.idx}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex justify-between items-center">
                {/* Status Indicator & Phase Name */}
                <div className="flex items-center space-x-3">
                  <span
                    className={`w-3 h-3 rounded-full ${milestone.status === 'Completed' ? 'bg-green-500' :
                      milestone.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-400'
                      }`}
                  ></span>
                  <span className="font-medium">{milestone.title || milestone.phase}</span>
                </div>

                {/* Status Badge */}
                <Badge
                  variant="secondary"
                  className={`${milestone.status === 'Completed' ? 'bg-green-100 text-green-800 hover:bg-green-100' :
                    milestone.status === 'In Progress' ? 'bg-blue-100 text-blue-800 hover:bg-blue-100' : 'bg-gray-100 text-gray-800 hover:bg-gray-100'
                    }`}
                >
                  {milestone.status}
                </Badge>
              </div>

              {/* Target Date */}
              <p className="text-sm text-gray-500 mt-1">
                Target Date: {milestone.due_date || milestone.targetDate}
              </p>
            </Card>
          ))}
        </div>
      }
      <MilestonesPopUp opened={opened} close={() => setOpened(false)} />
    </div>
  );
}
