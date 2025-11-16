"use client";

import {
  AwardIcon,
  CostIcon,
  ImpactIcon,
  PaybackIcon,
  SolarPowerIcon,
  TimeLineIcon,
} from "@/public/assets/icons";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useEffect, useState } from "react";
import Requests from "@/lib/api/index";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";
import UpdateStrategyForm from "./Forms/UpdateStrategy";
import DeleteAndConfirm from "./_components/DeleteAndConfirm";

interface Strategy {
  id: string | number;
  title: string;
  scope: string;
  status: string;
  impact: number;
  impact_unit: string;
  estimated_cost: number;
  estimated_cost_currency: string;
  payback_period: number;
  payback_period_unit: string;
  timeline: string;
  reasoning?: string;
  used_by?: string[];
}

interface PlannerStrategiesProps {
  
  activeStep: number;
  setActiveStep: (step: number) => void;
  setFinishedSteps: React.Dispatch<React.SetStateAction<number[]>>;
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
    case "IN_PROGRESS":
      return {
        className: "bg-warning/10 text-warning border-warning/30",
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

const PlannerStrategies: React.FC<PlannerStrategiesProps> = ({
  activeStep,
  setActiveStep,
  setFinishedSteps,
}) => {
  const { t } = useTranslation();
  const [isDeleteLoad, setIsDeleteLoad] = useState(false);
  const [allStrategies, setallStrategies] = useState<Strategy[]>([]);

  const [loading, setLoading] = useState(false);
  const [isSubmiting, setIsSubmiting] = useState(false);

  const [selectedStrategies, setSelectedStrategies] = useState<Strategy[]>([]);

  const handleSelectStrategy = (strategy: Strategy) => {
    setSelectedStrategies((prevSelected) => {
      const exists = prevSelected.find((s) => s.id === strategy.id);
      if (exists) {
        return prevSelected.filter((s) => s.id !== strategy.id);
      } else {
        return [...prevSelected, strategy];
      }
    });
  };

  async function getOldStrategies() {
    setLoading(true);
    try {
      const res = await Requests.Decarbonization.getStrategies();
      setallStrategies(res.data.strategies);
    } catch (error: any) {
      if (error.response?.data?.message === "No strategies found") {
        setallStrategies([]);
      }
      throw error;
    } finally {
      setLoading(false);
    }
  }

  const [currentPage, setCurrentPage] = useState(1);
  const strategiesPerPage = 6;

  const indexOfLastStrategy = currentPage * strategiesPerPage;
  const indexOfFirstStrategy = indexOfLastStrategy - strategiesPerPage;

  const currentStrategies = allStrategies?.slice(
    indexOfFirstStrategy,
    indexOfLastStrategy
  );

  const totalPages = Math.ceil(
    (allStrategies?.length || 0) / strategiesPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const actionPlannesForSelectedStrategies = async () => {
    const selectedIds = selectedStrategies.map((s) => s.id);
    setIsSubmiting(true);
    try {
      const res = await Requests.Decarbonization.strategiesBulkUpdateStatus({
        strategy_ids: selectedIds,
        status: "IN_PROGRESS"
      });
      if (res.success) {
        setSelectedStrategies([]);
        setActiveStep(3);
        setFinishedSteps((prev) => [...prev, 3]);
      } else {
        alert(res.message || "Error creating action plans. Please try again.");
      }
    } catch (error) {
      console.error("Error updating strategies:", error);
      alert("Error creating action plans. Please try again.");
    } finally {
      setIsSubmiting(false);
    }
  };

  const handleDeleteStrategy = async (strategyId: any) => {
    setIsDeleteLoad(true);
    try {
      await Requests.Decarbonization.strategiesBulkDelete({ strategy_ids: [strategyId] });
      getOldStrategies();
    } catch (error) {
      alert("An error occurred while deleting the strategy");
    } finally {
      setIsDeleteLoad(false);
    }
  };

  useEffect(() => {
    getOldStrategies();
  }, [activeStep === 2]);

  return (
    <>
      {activeStep === 2 && (
        <>
          <h3 className="text-xl text-text-muted font-bold mt-3 font-en-body">
            {t("AI-Generated Strategies")}
          </h3>
          <p className="text-sm text-text-subtle mb-4 font-en-body">
            {t(
              "Based on your readiness assessment, here are personalized decarbonisation strategies"
            )}
          </p>

          <div className="bg-bg-2 p-4 rounded-lg border border-border-subtle my-5 flex justify-between items-center">
            <div>
              <b className="font-en-body text-text">{t("Selected Strategies")}</b>
              <h3 className="font-en-body text-text-muted">
                {" "}
                {selectedStrategies.length}{" "}
                {t("strategies selected for implementation")}
              </h3>
            </div>

            <Button
              disabled={selectedStrategies.length === 0 || isSubmiting}
              onClick={actionPlannesForSelectedStrategies}
              className="bg-primary flex items-center font-en-body"
            >
              {isSubmiting ? "Loading..." : (
                <>
                  {t("Create Action Plan")} <MdKeyboardArrowRight size={25} />
                </>
              )}
            </Button>
          </div>
          {loading && <Spinner />}

          {currentStrategies.length > 0 &&
            currentStrategies.map((st, i) => (
              <div
                key={i}
                onClick={() => {
                  if (st.status !== "IN_PROGRESS") {
                    handleSelectStrategy(st);
                  }
                }}
                className={`p-4 bg-bg-2 rounded-lg border-2 mt-3 transition-all ${st.status !== "IN_PROGRESS" ? "cursor-pointer bg-bg-2 hover:shadow-md" : ""
                  } ${selectedStrategies.find((s) => s.id === st.id)
                    ? "border-primary"
                    : "bg-bg-2 border-border-subtle relative"
                  }`}
              >
                {loading && <Spinner />}


                <div className="flex bg-bg-2 justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full">
                      <SolarPowerIcon />
                    </div>
                    <div>
                      <b className="font-bold text-text font-en-body">{st.title}</b>
                      <p className="font-en-body">{st.scope}</p>
                    </div>
                  </div>
                  <div>
                    <div
                      className="flex justify-end items-center mb-3 gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <UpdateStrategyForm
                        refetchData={getOldStrategies}
                        strategie={st}
                      />
                      <DeleteAndConfirm
                        handleDeleteStrategy={handleDeleteStrategy}
                        st={st}
                        loading={loading}
                        getOldStrategies={getOldStrategies}
                      />
                    </div>
                    <Badge
                      variant="outline"
                      className={`ml-4 w-20 font-en-body ${getStatusBadgeStyle(st.status).className}`}
                    >
                      {getStatusBadgeStyle(st.status).label}
                    </Badge>
                  </div>
                </div>


                <div className="mt-4 grid lg:grid-cols-4 gap-4">
                  <p className="text-sm text-text-muted flex gap-1 font-en-body">
                    <ImpactIcon /> Impact:{" "}
                    <b>
                      {st.impact} {st.impact_unit}
                    </b>
                  </p>
                  <p className="text-sm text-text-muted flex gap-1 font-en-body">
                    {" "}
                    <CostIcon /> Cost:{" "}
                    <b>
                      {" "}
                      {st.estimated_cost} {st.estimated_cost_currency}{" "}
                    </b>
                  </p>
                </div>

                <div className="mt-4 grid lg:grid-cols-4 gap-4">
                  <p className="text-sm text-text-muted flex gap-1 font-en-body">
                    <PaybackIcon /> Payback:{" "}
                    <b>
                      {" "}
                      {st.payback_period} {st.payback_period_unit}
                    </b>
                  </p>
                  <p className="text-sm text-text-muted flex gap-1 font-en-body">
                    {" "}
                    <TimeLineIcon /> Timeline: <b>{st.timeline}</b>
                  </p>
                </div>

                {st?.reasoning && (
                  <>
                    <div className="bg-primary/10 p-2 rounded-xl my-5">
                      <b className="p-1 font-en-body text-text-muted text-sm">AI Reasoning:</b> <b className="font-en-body text-text-subtle text-sm">{st?.reasoning}</b>{" "}
                    </div>
                  </>
                )}
                {st?.used_by && st.used_by.length > 0 && (
                  <h3 className="flex gap-1 font-en-body text-text-muted">
                    <AwardIcon /> Used by:{" "}
                    <b className="font-en-body">
                      {" "}
                      {st?.used_by.map((text, i) => (
                        <span key={i}>
                          {" "}
                          {text} {st.used_by!.length - 1 === i ? "" : ","}{" "}
                        </span>
                      ))}{" "}
                    </b>
                  </h3>
                )}
              </div>
            ))}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 my-4">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded ${currentPage === 1
                  ? "bg-bg-5 text-text cursor-not-allowed font-en-body"
                  : "bg-primary text-bg-background font-en-body"
                  }`}
              >
                Prev
              </button>
              <span className="mx-2 text-sm font-en-body text-text-muted">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded ${currentPage === totalPages
                  ? "bg-bg-5 text-text cursor-not-allowed font-en-body"
                  : "bg-primary text-bg-background font-en-body"
                  }`}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default PlannerStrategies;