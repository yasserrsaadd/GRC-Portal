"use client";

import Requests from "@/lib/api/index";
import { Spinner } from "@/components/ui/spinner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { AiFillEdit, AiOutlineUser } from "react-icons/ai";
import { FaCheck, FaTrash } from "react-icons/fa";
import { GoClock } from "react-icons/go";
import UpdateStrategyTask from "../Forms/UpdateStrategyTask";

interface Task {
  id: string | number;
  description: string;
  source: string;
  assignees: (string | number)[];
  due_date?: string;
  status: "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
  [key: string]: any;
}

interface ClickedStrategy {
  id: string | number;
  [key: string]: any;
}

interface Assignee {
  id: string | number;
  name: string;
  [key: string]: any;
}

interface SingleStrategyTaskProps {
  task: Task;
  strategyId: string | number;
  isLoading: boolean;
  clickedStrategy: ClickedStrategy;
  setRefetchStrategy: (value: boolean) => void;
  refetchStrategy: boolean;
  getStrategies: () => void;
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
        className: "bg-info/10 text-info border-0",
        label: "In Progress"
      };
    case "COMPLETED":
      return {
        className: "bg-success/10 text-success border-0",
        label: "Done"
      };
    case "DRAFT":
      return {
        className: "bg-bg-5/10 text-bg-background border-bg-5",
        label: "Draft"
      };
    case "REJECTED":
      return {
        className: "bg-warning/10 text-warning",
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

const SingleStrategyTask: React.FC<SingleStrategyTaskProps> = ({
  task,
  strategyId,
  isLoading,
  clickedStrategy,
  setRefetchStrategy,
  refetchStrategy,
  getStrategies,
}) => {
  const [opened, setOpened] = useState(false);

  const [isDelete, setIsDelete] = useState(false);
  const [isDeleteLoad, setIsDeleteLoad] = useState(false);

  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const [isUpdateStatusLoad, setIsUpdateStatusLoad] = useState(false);

  const [currentAssignees, setCurrentAssignees] = useState<string[]>([]);

  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const assigneesData = async () => {
    const storedAssignees = localStorage.getItem("assignees");
    if (storedAssignees) {
      try {
        const parsedAssignees: Assignee[] = JSON.parse(storedAssignees);
        const uniqueNames = [...new Set(parsedAssignees.map((item) => item))];
        const assigneeUsers = uniqueNames.filter((user) =>
          task.assignees.includes(user.id)
        );
        const justNames = assigneeUsers.map((user) => user.name);
        setCurrentAssignees(justNames);
      } catch (error) {
        console.error("Error parsing stored assignees:", error);
      }
    }
  };

  const updateTaskToCompleted = async () => {
    setIsUpdateStatusLoad(true);
    try {
      const res = await Requests.Decarbonization.updateTaskToCompleted({
        strategy_id: strategyId,
        task_id: task.id,
      });
      setIsUpdateStatus(false);
      setRefetchStrategy(!refetchStrategy);
      getStrategies();
      setAlertMessage("Task updated successfully!");
      setShowSuccessAlert(true);
    } catch (err) {
      setAlertMessage("Error updating task. Please try again later.");
      setShowErrorAlert(true);
      console.error("Submission error:", err);
    } finally {
      setIsUpdateStatusLoad(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleteLoad(true);
    try {
      const res = await Requests.Decarbonization.deleteTask({
        strategy_id: strategyId,
        task_id: task.id,
      });
      
      setAlertMessage("Task deleted successfully!");
      setShowSuccessAlert(true);
      setIsDelete(false);
      
      getStrategies();
      setRefetchStrategy(!refetchStrategy);
    } catch (err) {
      setAlertMessage("Error deleting task. Please try again later.");
      setShowErrorAlert(true);
      console.error("Delete error:", err);
    } finally {
      setIsDeleteLoad(false);
    }
  };

  useEffect(() => {
    assigneesData();
  }, []);

  return (
    <>
      <div className="border border-border-subtle rounded-lg p-4 bg-bg-2 mt-4 relative">
        <Dialog open={opened} onOpenChange={setOpened}>
          <DialogContent className="w-[700px] p-5 max-w-full bg-bg-2 border border-border-subtle rounded-lg">
            <DialogHeader>
              <DialogTitle className="mb-2 text-text text-xl font-en-body">Update Task</DialogTitle>
              <hr className="text-text-subtle" />
            </DialogHeader>
            <UpdateStrategyTask
              refetchStrategy={() => setRefetchStrategy(!refetchStrategy)}
              getStrategies={getStrategies}
              strageyId={strategyId}
              task={task}
            />
          </DialogContent>
        </Dialog>

        {isLoading && clickedStrategy.id === strategyId ? (
          <div className="flex bg-secondary-primary-lite dark:bg-secondary-primary-lite/20 justify-center items-center p-2 rounded-lg mt-4 absolute inset-0 w-full h-full z-10">
            <Spinner />
          </div>
        ) : (
          <div className="bg-bg-2">
            <h3 className="text-primary capitalize font-bold rounded-xl text-lg">
              Created By: <span className="uppercase">{task.source}</span>{" "}
            </h3>

            <p>{task.description}</p>

            <div className="flex gap-3 items-center">
              <p className="flex items-center gap-2">
                {" "}
                <AiOutlineUser /> Assign:
                {currentAssignees.map((person, i) => (
                  <span className="mx-2" key={i}>
                    {person}
                  </span>
                ))}
              </p>

              <p className="flex gap-2 items-center">
                <GoClock /> Due Date:{" "}
                {task?.due_date
                  ? new Date(task.due_date).toLocaleDateString()
                  : "Not set yet"}
              </p>
            </div>

            <Badge
              variant="outline"
              className={`h-8 w-25 mt-3 rounded-2xl font-en-body ${getStatusBadgeStyle(task.status).className}`}
            >
              {getStatusBadgeStyle(task.status).label}
            </Badge>

            <div className="absolute right-2 top-2 flex items-center gap-2">
              {task.status !== "COMPLETED" && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      {!isUpdateStatus ? (
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setIsUpdateStatus(true)}
                          className="border-2 w-9 h-9 rounded-lg"
                        >
                          <FaCheck className="text-green-500" />
                        </Button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            onClick={updateTaskToCompleted}
                            disabled={isUpdateStatusLoad}
                            className="p-1 bg-primary/10 border-2 rounded-lg flex items-center gap-1"
                          >
                            Confirm {isUpdateStatusLoad && <Spinner />}
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setIsUpdateStatus(false)}
                            className="bg-primary/10 border-2 rounded-lg p-1"
                          >
                            Cancel
                          </Button>
                        </div>
                      )}
                    </TooltipTrigger>
                    <TooltipContent side="left">
                      <p>Mark as Completed</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}

              <Button
                variant="outline"
                size="icon"
                onClick={() => setOpened(true)}
                className="border-2 w-9 h-9 rounded-lg"
              >
                <AiFillEdit className="text-primary" size={19} />
              </Button>

              {!isDelete ? (
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsDelete(true)}
                  className="border-2 w-9 h-9 rounded-lg"
                >
                  <FaTrash className="text-red-600" size={19} />
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    disabled={isDeleteLoad}
                    onClick={handleDelete}
                    className="border-2 px-2 h-9 rounded-lg flex items-center gap-1"
                  >
                    Confirm <FaTrash className="text-red-600" size={19} />
                    {isDeleteLoad && <Spinner />}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsDelete(false)}
                    className="border-2 px-2 h-9 rounded-lg"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <AlertDialog open={showSuccessAlert} onOpenChange={setShowSuccessAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Success</AlertDialogTitle>
            <AlertDialogDescription>
              {alertMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showErrorAlert} onOpenChange={setShowErrorAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Error</AlertDialogTitle>
            <AlertDialogDescription>
              {alertMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SingleStrategyTask;