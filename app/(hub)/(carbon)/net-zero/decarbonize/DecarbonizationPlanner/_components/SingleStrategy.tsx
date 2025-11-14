"use client";

import Requests from "@/lib/api/index";
import { useEffect, useState } from "react";
import SingleStrategyTask from "./SingleStrategyTask";
import { Spinner } from "@/components/ui/spinner";

interface Task {
  id: string | number;
  description: string;
  source: string;
  assignees: (string | number)[];
  due_date?: string;
  status: "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
  [key: string]: any;
}

interface Strategy {
  id: string | number;
  tasks: Task[];
  [key: string]: any;
}

interface ClickedStrategy {
  id: string | number;
  [key: string]: any;
}

interface SingleStrategyProps {
  clickedStrategy: ClickedStrategy | null;
  getStrategies: () => void;
}

const SingleStrategy: React.FC<SingleStrategyProps> = ({
  clickedStrategy,
  getStrategies,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [refetchStrategy, setRefetchStrategy] = useState(false);
  const [showStrategy, setShowStrategy] = useState<Strategy | null>(null);

  const getStrategyById = async () => {
    if (!clickedStrategy?.id) return;
    
    setIsLoading(true);

    try {
      const res = await Requests.Decarbonization.getSingleStrategy({ 
        strategy_id: clickedStrategy.id 
      });
      
      setShowStrategy({
        ...res.data,
        tasks: res.data.tasks ? [...res.data.tasks] : []
      });
    } catch (err) {
      console.error("Error fetching strategy:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (clickedStrategy !== null) {
      getStrategyById();
    }
  }, [clickedStrategy, refetchStrategy]);

  return (
    <div className="relative">
      {isLoading ? (
        <div className="flex bg-bg-2 justify-center items-center p-2 rounded-lg mt-4 absolute inset-0 w-full h-full z-10">
          <Spinner />
        </div>
      ) : (
        <>
          {clickedStrategy !== null &&
            showStrategy?.tasks &&
            showStrategy.tasks.length > 0 ? (
            showStrategy.tasks.map((task, index) => (
              <SingleStrategyTask
                refetchStrategy={refetchStrategy}
                setRefetchStrategy={setRefetchStrategy}
                clickedStrategy={clickedStrategy}
                key={task.id || index}
                getStrategies={getStrategies}
                isLoading={isLoading}
                task={task}
                strategyId={clickedStrategy.id}
              />
            ))
          ) : (
            clickedStrategy !== null && !isLoading && (
              <div className="text-center p-8 text-text-subtle">
                No tasks found for this strategy
              </div>
            )
          )}
        </>
      )}
    </div>
  );
};

export default SingleStrategy;