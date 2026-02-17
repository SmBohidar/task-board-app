import { useState, useMemo } from "react";
import { Search, Activity } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import TaskColumn from "@/components/TaskColumn";
import AddTaskDialog from "@/components/AddTaskDialog";
import ConfirmDialog from "@/components/ConfirmDialog";
import BoardHeader from "@/components/BoardHeader";
import type { Priority, Status } from "@/types/task";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useTaskStore } from "@/store/taskStore";

interface LogEntry {
  id: string;
  message: string;
  timestamp: Date;
}

const Board = () => {
  // Task store
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const moveTask = useTaskStore((state) => state.moveTask);
  const resetTasks = useTaskStore((state) => state.resetTasks);
  
  // Local UI state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "init", message: "Board initialized", timestamp: new Date() },
  ]);
  const [logsOpen, setLogsOpen] = useState(false);

  const addLog = (message: string) => {
    setLogs((prev) => [{ id: crypto.randomUUID(), message, timestamp: new Date() }, ...prev].slice(0, 20));
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (statusFilter !== "all" && t.status !== statusFilter) return false;
        if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
        return true;
      })
      .sort((a, b) => {
        const aDate = a.dueDate?.getTime() ?? Infinity;
        const bDate = b.dueDate?.getTime() ?? Infinity;
        return aDate - bDate;
      });
  }, [tasks, search, statusFilter, priorityFilter]);

  const handleAdd = (title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => {
    addTask(title, priority, description, dueDate, tags);
    addLog(`Task "${title}" created`);
  };

  const handleMove = (taskId: string, newStatus: Status) => {
    const task = tasks.find((t) => t.id === taskId);
    moveTask(taskId, newStatus);
    if (task) {
      const statusLabels: Record<Status, string> = { todo: "Todo", "in-progress": "In Progress", done: "Done" };
      addLog(`"${task.title}" moved to ${statusLabels[newStatus]}`);
    }
  };

  const handleDelete = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    deleteTask(taskId);
    if (task) addLog(`"${task.title}" deleted`);
  };

  const handleEdit = (taskId: string, title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => {
    updateTask(taskId, title, priority, description, dueDate, tags);
    addLog(`Task "${title}" updated`);
  };

  const handleReset = () => {
    resetTasks();
    addLog("Board reset to defaults");
  };

  const columns: { title: string; status: Status }[] = [
    { title: "Todo", status: "todo" },
    { title: "In Progress", status: "in-progress" },
    { title: "Done", status: "done" },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Navbar */}
        <BoardHeader
          onAddTask={() => setDialogOpen(true)}
          onReset={() => setResetDialogOpen(true)}
        />

        {/* Filters */}
        <div className="flex items-center gap-2.5 flex-wrap mb-6">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-50 h-9 pl-10 pr-4 rounded-xl border border-border bg-accent/30 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 focus:bg-card transition-all duration-200"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-35 rounded-xl border-border bg-accent/30 h-9 focus:ring-2 focus:ring-primary/20">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="todo">Todo</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-35 rounded-xl border-border bg-accent/30 h-9 focus:ring-2 focus:ring-primary/20">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Kanban Columns */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-4 mb-6">
          {columns.map((col) => (
            <TaskColumn
              key={col.status}
              title={col.title}
              status={col.status}
              tasks={filteredTasks.filter((t) => t.status === col.status)}
              onMove={handleMove}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>

        {/* Activity Log */}
        <Collapsible open={logsOpen} onOpenChange={setLogsOpen}>
          <div className="bg-card rounded-2xl border border-border/80 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)] overflow-hidden">
            <CollapsibleTrigger asChild>
              <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-accent/30 transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-accent/60 flex items-center justify-center">
                    <Activity className="w-3.5 h-3.5 text-foreground" />
                  </div>
                  <span className="text-[13px] font-semibold text-foreground">Activity Log</span>
                  <span className="text-[11px] font-medium bg-foreground/10 text-foreground rounded-full px-2 py-0.5">{logs.length}</span>
                </div>
                <svg
                  className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${logsOpen ? "rotate-180" : ""}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="border-t border-border/60">
                <div className="max-h-55 overflow-y-auto">
                  {logs.map((log, index) => (
                    <div
                      key={log.id}
                      className={`flex items-center gap-3 px-5 py-2.5 text-[13px] hover:bg-accent/20 transition-colors ${
                        index !== logs.length - 1 ? "border-b border-border/40" : ""
                      }`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      <span className="text-foreground truncate">{log.message}</span>
                      <span className="text-muted-foreground/50 ml-auto text-[11px] font-medium shrink-0 tabular-nums">
                        {log.timestamp.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      </div>

      <AddTaskDialog open={dialogOpen} onOpenChange={setDialogOpen} onAdd={handleAdd} />

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        open={resetDialogOpen}
        onOpenChange={setResetDialogOpen}
        title="Reset Board"
        description="Are you sure you want to reset the board? This will restore all default tasks and remove any changes you've made. This action cannot be undone."
        confirmLabel="Reset Board"
        onConfirm={handleReset}
        variant="destructive"
      />
    </div>
  );
};

export default Board;
