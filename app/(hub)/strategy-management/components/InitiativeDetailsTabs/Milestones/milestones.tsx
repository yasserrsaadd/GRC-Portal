'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { AIIcon } from "@/public/assets/icons";
import { useState } from "react";
import type { Milestone } from '../../../types';
import MilestonesPopUp from "./MilestonesPopUp";

const INITIAL_MILESTONES: Milestone[] = [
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

export default function Milestones() {
  const { addAlert } = useAlert();
  const [opened, setOpened] = useState(false);
  const [data, setData] = useState<Milestone[]>(INITIAL_MILESTONES);
  const [loading, setLoading] = useState(false);

  const generateWithAI = async () => {
    const payload = {
      processor: "strategy_management_milestones" as const,
      resources: {
        org_info: {
          company_name: "test comp",
          annual_revenue_total: 1000
        },
        recent_data: INITIAL_MILESTONES as any // Type compatibility with API
      }
    };

    try {
      setLoading(true);
      const response = await Requests.GenAI.generateMilestones(payload);

      if (response?.ai_response?.milestones) {
        setData(response.ai_response.milestones);
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'Milestones generated successfully!',
          duration: 3000
        });
      }
    } catch (error) {
      console.error("[generateWithAI] Error:", error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'Failed to generate milestones. Please try again.',
        duration: 5000
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status?: string) => {
    if (status === 'Completed') return 'bg-green-500';
    if (status === 'In Progress') return 'bg-blue-500';
    return 'bg-gray-400';
  };

  const getStatusBadgeClasses = (status?: string) => {
    if (status === 'Completed') {
      return 'bg-green-100 text-green-800 hover:bg-green-100';
    }
    if (status === 'In Progress') {
      return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
    }
    return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Project Milestones</h2>
        <div className="flex gap-3">
          <Button
            className="bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white hover:opacity-90"
            disabled={loading}
            onClick={generateWithAI}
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
      {loading ? (
        <div className="flex justify-center items-center py-8">
          <Spinner className="size-8" />
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((milestone, idx) => (
            <Card
              key={milestone.id || idx}
              className="border border-border-main rounded-lg p-4"
            >
              <div className="flex justify-between items-center">
                {/* Status Indicator & Phase Name */}
                <div className="flex items-center space-x-3">
                  <span className={`w-3 h-3 rounded-full ${getStatusColor(milestone.status)}`} />
                  <div className="flex flex-col">
                    <span className="font-medium">{milestone.title || milestone.phase}</span>
                    {milestone.description && (
                      <span className="text-sm text-muted-foreground mt-1">
                        {milestone.description}
                      </span>
                    )}
                  </div>
                </div>

                {/* Status Badge */}
                {milestone.status && (
                  <Badge
                    variant="secondary"
                    className={getStatusBadgeClasses(milestone.status)}
                  >
                    {milestone.status}
                  </Badge>
                )}
              </div>

              {/* Target Date & Budget */}
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span>
                  Target Date: {milestone.due_date || milestone.targetDate}
                </span>
                {milestone.budget && (
                  <span>
                    Budget: €{milestone.budget.toLocaleString()}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      <MilestonesPopUp opened={opened} close={() => setOpened(false)} />
    </div>
  );
}
