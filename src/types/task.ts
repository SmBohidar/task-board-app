export type Priority = "low" | "medium" | "high";
export type Status = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate?: Date;
  tags?: string[];
  createdAt: Date;
}

export const priorityConfig: Record<Priority, { label: string; className: string }> = {
  low: {
    label: "Low",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  },
  medium: {
    label: "Medium",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  },
  high: {
    label: "High",
    className: "bg-red-500/10 text-red-600 border-red-500/20",
  },
};
