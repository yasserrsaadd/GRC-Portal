"use client";

import Requests from "@/lib/api/index";
import {
  CostIcon,
  ImpactIcon,
  PaybackIcon,
  TimeLineIcon,
} from "@/public/assets/icons";
import AiButton from "@/components/aiButton/AiButton";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaCheck, FaTrash } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

interface Task {
  id: string | number;
  status: "COMPLETED" | "IN_PROGRESS";
  description: string;
}

interface Strategy {
  id: string | number;
  status: string;
  title: string;
  priority: string;
  impact: number | string;
  impact_unit: string;
  estimated_cost: number | string;
  estimated_cost_currency: string;
  payback_period: number | string;
  payback_period_unit: string;
  timeline: string;
  tasks: Task[];
}


interface StrategyCardProps {
  index: number;
  strategy: Strategy;
  getStrategies: () => void;
  loading: boolean;
  showClickedStrategy: (strategy: Strategy | null) => void;
  clickedStrategy: Strategy | null;
}


const getStatusBadgeStyle = (status: string): {
  className: string;
  label: string;
} => {
  switch (status.toUpperCase()) {
    case "HIGH":
      return {
        className: "bg-danger/10 text-danger border-danger/20 ",
        label: "High"
      };
      case "MEDIUM":
      return {
        className: "bg-warning/10 text-warning border-warning/30",
        label: "Medium"
      };
    case "IN_PROGRESS":
      return {
        className: "bg-warning/20 text-warning border-warning/40",
        label: "In Progress"
      };
    case "DRAFT":
      return {
        className: "bg-bg-5/10 text-bg-background border-bg-5",
        label: "Draft"
      };
    case "REJECTED":
      return {
        className: "bg-warning/10 text-warning border-warning/30",
        label: "Rejected"
      };
    case "ARCHIVED":
      return {
        className: "bg-bg-4/10 text-bg-background border-bg-4",
        label: "Archived"
      };
    default:
      return {
        className: "bg-primary/10 text-primary border-primary/20",
        label: status
      };
  }
};

const StrategyCard: React.FC<StrategyCardProps> = ({
  index,
  strategy,
  getStrategies,
  loading,
  showClickedStrategy,
}) => {
  const [isDelete, setIsDelete] = useState(false);
  const [isDeleteLoad, setIsDeleteLoad] = useState(false);
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);

  const completedTasks = strategy.tasks.filter(
    (e) => e.status === "COMPLETED"
  ).length;
  const totalTasks = strategy.tasks.length;
  const progressValue =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-bg-2 w-full border border-border-subtle rounded-xl mt-0 top-5 relative">
      <button
        onClick={() => showClickedStrategy(strategy)}
        className="w-full h-full p-5 pb-14"
      >
        <div className="flex justify-between">
          <b className="block text-start font-en-body text-lg">Implementation Timeline</b>
          <Badge
            variant="outline"
            className={`ml-4 w-20 font-en-body ${getStatusBadgeStyle(strategy.priority).className}`}
          >
            {getStatusBadgeStyle(strategy.priority).label}
          </Badge>
        </div>

        <div className="flex justify-between items-center w-full mt-5">
          <div className="flex gap-4">
            <h3
              className={`relative text-primary flex items-center justify-center w-8 h-8 bg-bg-2 border-2 border-primary rounded-full`}
            >
              0{index + 1}
              <div className="w-0.5 h-23 border-l-2 border-dotted border-primary my-1 absolute top-10"></div>
            </h3>
            <div>
              <b className="block text-start font-en-body text-text-muted"> {strategy.title}</b>
              <p className="text-sm text-text-muted font-en-body">
                Based on your electricity usage (2.4 GWh/year) and regional
                solar irradiance, this would reduce Scope 2 emissions by 35%
              </p>
            </div>
          </div>
        </div>

        <div className="ml-12">
          <div className="mt-4 grid lg:grid-cols-4 gap-4">
            <p className="text-sm text-text-muted flex gap-3">
              <ImpactIcon /> Impact:{" "}
              <b>
                {strategy.impact} {strategy.impact_unit}
              </b>
            </p>
            <p className="text-sm text-text-muted flex gap-3">
              {" "}
              <CostIcon /> Estimated Cost:{" "}
              <b>
                {" "}
                {strategy.estimated_cost} {strategy.estimated_cost_currency}{" "}
              </b>
            </p>
          </div>
          <div className="mt-4 grid lg:grid-cols-4 gap-4">
            <p className="text-sm text-text-muted flex gap-3">
              <PaybackIcon /> Payback:{" "}
              <b>
                {" "}
                {strategy.payback_period} {strategy.payback_period_unit}
              </b>
            </p>
            <p className="text-sm text-text-muted flex gap-3">
              {" "}
              <TimeLineIcon /> Timeline: <b>{strategy.timeline}</b>
            </p>
          </div>
          <div className="p-2 bg-primary/10 rounded-xl mt-5 mb-3">
            <div className="w-full">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-text-muted font-en-body">
                  Progress
                </span>
                <span className="text-sm font-medium text-text-muted font-en-body">
                  {completedTasks} of {totalTasks} tasks
                </span>
              </div>
              <Progress value={progressValue} className="h-2" />

              {strategy.tasks.map((task) => (
                <div key={task.id} className="mt-2 flex items-center gap-2">
                  <FaCheck
                    className={`${task.status == "IN_PROGRESS"
                      ? "text-primary"
                      : "text-primary line-through"
                      }`}
                  />
                  <span
                    className={`${task.status == "IN_PROGRESS"
                      ? "text-text-muted"
                      : "text-primary line-through"
                      }`}
                  >
                    {" "}
                    {task.description}{" "}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};

export default StrategyCard;