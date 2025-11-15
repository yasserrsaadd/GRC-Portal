"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

import {
  CompeletedIcon,
  InProgressIcon,
  LeafIcon,
  TargetIcon,
} from "@/public/assets/icons";
import { useEffect, useState } from "react";
import Requests from "@/lib/api/index";
import StrategyCard from "./_components/StrategyCard";
import { Spinner } from "@/components/ui/spinner";
import SingleStrategy from "./_components/SingleStrategy";

interface Task {
  id: string | number;
  status: "COMPLETED" | "IN_PROGRESS";
  description: string;
}

interface Strategy {
  id: string | number;
  status: string;
  title: string;
  name?: string;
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

interface ActionInfo {
  total_impact?: number;
  total_strategies?: number;
  in_progress_strat_count?: number;
  completed_strat_count?: number;
  strategies: Strategy[];
}

interface ActionPlanProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
  showClickedStrategy: (strategy: Strategy | null) => void;
  clickedStrategy: Strategy | null;
}



const ActionPlan: React.FC<ActionPlanProps> = ({
  activeStep,
  setActiveStep,
  showClickedStrategy,
  clickedStrategy,
}) => {
  const { t } = useTranslation();

  const [strategiesData, setStrategiesData] = useState<Strategy[]>([]);
  const [actionInfo, setActionInfo] = useState<ActionInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const cards = [
    {
      title: "Total Impact",
      icon: <LeafIcon />,
      value: `${actionInfo?.total_impact || "0"} tCO₂e` || "0",
    },
    {
      title: "Strategies",
      icon: <TargetIcon />,
      value: actionInfo?.total_strategies || "0",
    },
    {
      title: "In Progress",
      icon: <InProgressIcon />,
      value: actionInfo?.in_progress_strat_count || "0",
    },
    {
      title: "Completed",
      icon: <CompeletedIcon />,
      value: actionInfo?.completed_strat_count || "0",
    },
  ];

  const [currentPage, setCurrentPage] = useState<number>(1);
  const strategiesPerPage = 6;
  const indexOfLastStrategy = currentPage * strategiesPerPage;
  const indexOfFirstStrategy = indexOfLastStrategy - strategiesPerPage;

  const currentStrategies = strategiesData?.slice(
    indexOfFirstStrategy,
    indexOfLastStrategy
  );

  const totalPages = Math.ceil(
    (strategiesData?.length || 0) / strategiesPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const getStrategies = async (): Promise<void> => {
    setIsLoading(true);

    try {
      const res = await Requests.Decarbonization.getStrategies();
      const inProgressStrategies = res.data.strategies.filter(
        (strategy: Strategy) => strategy.status === "IN_PROGRESS"
      );
      setStrategiesData(inProgressStrategies);
      setActionInfo(res.data);
      showClickedStrategy(clickedStrategy);
    } catch (err) {
      console.error("Submission error:", err);
      setStrategiesData([]);
      setActionInfo(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getStrategies();
  }, [activeStep === 3]);

  return (
    <>
      {clickedStrategy !== null ? (
        <div className="bg-bg-2 border border-border-subtle rounded-xl p-6 mt-6">
          <b className="text-xl">Strategy Tasks</b>
          <SingleStrategy
            clickedStrategy={clickedStrategy}
            getStrategies={getStrategies}
          />
        </div>
      ) : (
        <>
          {activeStep === 3 && (
            <>
              {isLoading && (
                <div className="flex bg-bg-2 justify-center items-center p-2 rounded-lg mt-4 absolute inset-0 w-full h-full z-10">
                  <Spinner />
                </div>
              )}
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl text-text-muted font-semibold mt-3 font-en-body">
                    {t("AI-Generated Strategies")}
                  </h3>
                  <p className="text-sm font-en-body text-text-subtle mb-4">
                    {t(
                      `Based on your readiness assessment, here are some personalized decarbonization strategies`
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                  <div
                    key={index}
                    className="bg-bg-2 rounded-lg border-2 border-border-subtle p-4 hover:shadow-lg transition-shadow flex justify-between items-center"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-text-muted">
                        {card.title}
                      </h3>
                      <span className="text-2xl font-bold text-text">
                        {card.value}
                      </span>
                    </div>
                    {card.icon}
                  </div>
                ))}
              </div>

              {currentStrategies !== null &&
                currentStrategies.map((strategy, index) => (
                   <StrategyCard
                    loading={isLoading}
                    showClickedStrategy={showClickedStrategy}
                    key={index}
                    index={index}
                    strategy={strategy}
                    getStrategies={getStrategies}
                    clickedStrategy={clickedStrategy}
                  />
                ))}

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 my-9">
                  <Button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    variant="outline"
                    className={`px-3 py-1 rounded ${
                      currentPage === 1
                        ? "bg-bg-5 text-bg-background cursor-not-allowed font-en-body"
                        : "bg-primary text-text font-en-body"
                    }`}
                  >
                    Prev
                  </Button>
                  <span className="mx-2 text-sm font-en-body">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    variant="outline"
                    className={`px-3 py-1 rounded ${
                      currentPage === totalPages
                        ? "bg-bg-5 text-bg-background cursor-not-allowed font-en-body"
                        : "bg-primary text-text font-en-body"
                    }`}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </>
  );
};

export default ActionPlan;