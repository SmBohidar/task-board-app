import { create } from "zustand";
import { STORAGE_KEYS, safeGet, safeSet, safeRemove } from "@/utils/storage";
import type { Task, Priority, Status } from "@/types/task";

interface TaskState {
  tasks: Task[];
  addTask: (title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => void;
  updateTask: (taskId: string, title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: Status) => void;
  resetTasks: () => void;
}

const defaultTasks: Task[] = [
  {
    id: "1",
    title: "DEMO 1(STATIC)",
    description: "Go through the project documentation and understand the scope",
    priority: "high",
    status: "done",
    dueDate: new Date("2026-02-12"),
    tags: ["documentation", "planning"],
    createdAt: new Date("2026-02-10"),
  },
  {
    id: "2",
    title: "DEMO 2(STATIC)",
    description: "Install dependencies and configure the project",
    priority: "high",
    status: "done",
    dueDate: new Date("2026-02-13"),
    tags: ["setup", "dev"],
    createdAt: new Date("2026-02-12"),
  },
  {
    id: "3",
    title: "DEMO 3(STATIC)",
    description: "Create ERD and define table relationships",
    priority: "medium",
    status: "in-progress",
    dueDate: new Date("2026-02-16"),
    tags: ["database", "design"],
    createdAt: new Date("2026-02-14"),
  },
  {
    id: "4",
    title: "DEMO 4(STATIC)",
    description: "Add test coverage for critical functions",
    priority: "low",
    status: "todo",
    dueDate: new Date("2026-02-28"),
    tags: ["testing"],
    createdAt: new Date("2026-02-16"),
  },
  {
    id: "5",
    title: "DEMO 5(STATIC)",
    description: "Resolve issue with sidebar not closing on mobile",
    priority: "high",
    status: "todo",
    dueDate: new Date("2026-02-18"),
    tags: ["bug", "ui"],
    createdAt: new Date("2026-02-17"),
  },
];

// Load tasks from storage, falling back to defaults
const loadTasksFromStorage = (): Task[] => {
  const stored = safeGet<Task[] | null>(STORAGE_KEYS.TASKS, null);
  if (stored === null) {
    return defaultTasks;
  }
  // Convert date strings back to Date objects
  return stored.map((t) => ({
    ...t,
    createdAt: new Date(t.createdAt),
    dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
  }));
};

// Helper to persist tasks
const persistTasks = (tasks: Task[]) => {
  safeSet(STORAGE_KEYS.TASKS, tasks);
};

export const useTaskStore = create<TaskState>()((set, get) => ({
  tasks: loadTasksFromStorage(),

  addTask: (title, priority, description, dueDate, tags) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      status: "todo",
      dueDate,
      tags,
      createdAt: new Date(),
    };
    const updated = [...get().tasks, newTask];
    persistTasks(updated);
    set({ tasks: updated });
  },

  updateTask: (taskId, title, priority, description, dueDate, tags) => {
    const updated = get().tasks.map((t) =>
      t.id === taskId ? { ...t, title, description, priority, dueDate, tags } : t
    );
    persistTasks(updated);
    set({ tasks: updated });
  },

  deleteTask: (id) => {
    const updated = get().tasks.filter((t) => t.id !== id);
    persistTasks(updated);
    set({ tasks: updated });
  },

  moveTask: (taskId, newStatus) => {
    const updated = get().tasks.map((t) =>
      t.id === taskId ? { ...t, status: newStatus } : t
    );
    persistTasks(updated);
    set({ tasks: updated });
  },

  resetTasks: () => {
    safeRemove(STORAGE_KEYS.TASKS);
    set({ tasks: defaultTasks });
  },
}));
