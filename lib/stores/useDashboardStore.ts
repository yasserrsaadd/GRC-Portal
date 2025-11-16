import Requests from "@/lib/api";
import { create } from "zustand";

// Types
interface Task {
  id: string;
  title: string;
  status: string;
  dueDate?: string;
  priority?: string;
  assignees?: string[];
  [key: string]: any;
}

interface TaskOverview {
  total: number;
  completed: { count: number };
  todo: { count: number };
  in_progress: { count: number };
  in_review: { count: number };
  overdue: { count: number };
}

interface Comment {
  id: string;
  text: string;
  author?: string;
  createdAt?: string;
  [key: string]: any;
}

interface TaskStats {
  totalTasks: number;
  finished: number;
  upcoming: number;
  pastDue: number;
  incomplete: number;
}

interface DashboardData {
  tasks: Task[];
  overview: TaskOverview;
}

interface DashboardState {
  // Dashboard Data
  dashboardData: DashboardData | null;
  tasks: Task[];
  comments: Comment[];
  taskStats: TaskStats;
  groups: any[];

  // User Data
  loading: boolean;
  error: string | null;

  // Actions
  fetchDashboardData: () => Promise<{ tasks: Task[]; overview: TaskOverview }>;
  initializeDashboard: () => Promise<{ dashboardData: { tasks: Task[]; overview: TaskOverview } } | null>;
  reset: () => void;
}

const useDashboardStore = create<DashboardState>((set, get) => ({
  // Dashboard Data
  dashboardData: null,
  tasks: [],
  comments: [],
  taskStats: {
    totalTasks: 0,
    finished: 0,
    upcoming: 0,
    pastDue: 0,
    incomplete: 0,
  },
  groups: [],

  // User Data
  loading: true,
  error: null,

  // Fetch Dashboard Data
  fetchDashboardData: async () => {
    try {
      // Fetch tasks and overview in parallel
      const [tasksRes, overviewRes] = await Promise.all([
        Requests.Task.getTasks(),
        Requests.Task.getTasksOverview(),
      ]);

      const tasks = tasksRes || [];
      const overview = overviewRes;

      // Prepare task stats from /tasks/overview
      const taskStats = {
        totalTasks: overview.total,
        finished: overview.completed.count,
        upcoming:
          overview.todo.count +
          overview.in_progress.count +
          overview.in_review.count,
        pastDue: overview.overdue.count,
        incomplete:
          overview.todo.count +
          overview.in_progress.count +
          overview.in_review.count +
          overview.overdue.count,
      };

      // No comments in new structure, set empty for now
      const allComments: Comment[] = [];

      set({
        dashboardData: {
          tasks,
          overview,
        },
        tasks,
        comments: allComments,
        taskStats,
        groups: [], // No groups info in new structure
        loading: false,
      });

      return { tasks, overview };
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  // Initialize Dashboard
  initializeDashboard: async () => {
    set({ loading: true });

    try {
      const dashboardData = await get().fetchDashboardData();
      return { dashboardData };
    } catch (error) {
      console.error("Failed to initialize dashboard:", error);
      return null;
    }
  },

  // Reset Store
  reset: () => {
    set({
      dashboardData: null,
      tasks: [],
      comments: [],
      taskStats: {
        totalTasks: 0,
        finished: 0,
        upcoming: 0,
        pastDue: 0,
        incomplete: 0,
      },
      groups: [],
      loading: false,
      error: null,
    });
  },
}));

export default useDashboardStore;
