"use client";

import Requests from "@/lib/api/index";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CalendarIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Owners from "@/components/Owner&Taging/owners";


interface Task {
  id: string | number;
  assignees: (string | number)[];
  description: string;
  due_date?: string;
  status: "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
  [key: string]: any;
}

interface TaskData {
  assignees: string[];
  description: string;
  dueDate: string;
  status: "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
}

interface UpdateStrategyTaskProps {
  task: Task;
  strageyId: string | number;
  getStrategies: () => void;
  isStrategiesLoading?: boolean;
  refetchStrategy: boolean | ((value: boolean) => void);
}

const UpdateStrategyTask: React.FC<UpdateStrategyTaskProps> = ({
  task,
  strageyId,
  getStrategies,
  isStrategiesLoading = false,
  refetchStrategy,
}) => {
  const statusValues = [
    { value: "IN_PROGRESS", label: "In Progress" },
    { value: "COMPLETED", label: "Completed" },
  ];

  const [isLoading, setIsLoading] = useState(false);
  const [assigneesArray, setAssigneesArray] = useState<any[]>([]);

  const [alertOpen, setAlertOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertDescription, setAlertDescription] = useState("");
  const [alertType, setAlertType] = useState<"success" | "error">("success");
  const [currentAssignees, setCurrentAssignees] = useState<string[]>([]);

  const [taskData, setTaskData] = useState<TaskData>({
    assignees: (task.assignees ?? []).map((a: any) => String(a)),
    description: task.description,
    dueDate: task?.due_date?.split("T")[0] || "Not set yet",
    status: task.status,
  });

    const showAlert = (title: string, description: string, type: "success" | "error" = "success") => {
    setAlertTitle(title);
    setAlertDescription(description);
    setAlertType(type);
    setAlertOpen(true);
  };

  const assigneesData = async () => {
    const storedAssignees = localStorage.getItem("assignees");
    if (storedAssignees) {
      try {
        const parsedAssignees = JSON.parse(storedAssignees);
        setAssigneesArray(parsedAssignees);
        const uniqueNames = [...new Set(parsedAssignees.map((item: any) => item))];
        const assigneeUsers = uniqueNames.filter((user: any) =>
          task.assignees?.includes(user.id)
        );
        const justNames = assigneeUsers.map((user: any) => user.name);
        setCurrentAssignees(justNames);
      } catch (error) {
        console.error("Error parsing stored assignees:", error);
      }
    }
  };

  useEffect(() => {
    assigneesData();
  }, []);

  const handleInputChange = (field: keyof TaskData, value: any) => {
    if (field === "dueDate" && value instanceof Date && !isNaN(value.getTime())) {
      const year = value.getFullYear();
      const month = String(value.getMonth() + 1).padStart(2, "0");
      const day = String(value.getDate()).padStart(2, "0");
      const formattedDate = `${year}-${month}-${day}`;
      setTaskData((prev) => ({
        ...prev,
        dueDate: formattedDate,
      }));
      return;
    }
    setTaskData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateTaks = async (taskId: string | number) => {
    setIsLoading(true);
    try {
      const res = await Requests.Decarbonization.updateTask({
        strategy_id: strageyId,
        task_id: taskId,
        assignees: taskData.assignees,
        description: taskData.description,
        due_date: taskData.dueDate,
      });
      getStrategies();
      if (typeof refetchStrategy === "function") {
        refetchStrategy(true);
      }
      showAlert("Success", "Task updated successfully!", "success");
    } catch (err) {
      showAlert("Error", "Error updating task. Please try again later.", "error");
      console.error("Submission error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isStrategiesLoading) return <Spinner />;

  return (
    <>
    <div className="rounded-xl mt-1 bg-bg-2 flex flex-col gap-4">
      <div className="space-y-2">
        <Label className="text-text font-en-body">Assignees</Label>
        <Owners
          currentOwners={currentAssignees}
          handleOwners={(v: (string | number)[]) => handleInputChange("assignees", v)}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-text font-en-body">Due Date: {taskData.dueDate}</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-between text-left font-normal",
                !taskData.dueDate && "text-muted-foreground"
              )}
            >
              <span className="font-en-body text-text-muted">Update the Date</span>
              <CalendarIcon className="mr-2 h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[470px] bg-transparent flex justify-end items-center p-0 border-0 shadow-none">
          <div className="bg-bg-2 rounded-xl p-2">
            <Calendar
              mode="single"
              selected={
                taskData.dueDate && taskData.dueDate !== "Not set yet"
                  ? new Date(taskData.dueDate)
                  : undefined
              }
              onSelect={(date) => handleInputChange("dueDate", date)}
              initialFocus
            />
          </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label className="font-en-body text-text" htmlFor="description">Description</Label>
        <Textarea
          id="description"
          className="w-full"
          value={taskData.description}
          onChange={(v) => handleInputChange("description", v.target.value)}
          placeholder="Task Description"
        />
      </div>

      <div className="flex justify-between items-center gap-5">
        <Button
          className=" bg-bg-5 text-text-subtle w-[70px] h-7"
          onClick={() => {}}
        >Cancel</Button>
        <Button
          className="w-[70px] h-7"
          onClick={() => updateTaks(task.id)}
        >Save</Button>
      </div>
    </div>
     <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={alertType === "error" ? "text-red-600" : "text-green-600"}>
              {alertTitle}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {alertDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setAlertOpen(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      </>
  );
};

export default UpdateStrategyTask;