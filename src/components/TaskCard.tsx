import { useState } from "react"
import { Calendar, MoreHorizontal, ArrowRight, Pencil, Trash2, AlertTriangle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { type Task, type Priority, type Status, priorityConfig } from "@/types/task"

// Re-export types for backward compatibility
export type { Task, Priority, Status }

interface TaskCardProps {
  task: Task
  onDelete: (id: string) => void
  onEdit?: (taskId: string, title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => void
  onMove?: (taskId: string, newStatus: Status) => void
}

export default function TaskCard({ task, onDelete, onEdit, onMove }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description || "")
  const [editPriority, setEditPriority] = useState<Priority>(task.priority)
  const [editDueDate, setEditDueDate] = useState(
    task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : ""
  )
  const [editTags, setEditTags] = useState(task.tags?.join(", ") || "")

  const priority = priorityConfig[task.priority]

  const formatDate = (date?: Date) => {
    if (!date) return null
    return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  // Calculate due status
  const getDueStatus = () => {
    if (!task.dueDate || task.status === "done") return null
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dueDate = new Date(task.dueDate)
    dueDate.setHours(0, 0, 0, 0)
    
    const diffTime = dueDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return "overdue"
    if (diffDays === 0) return "due-today"
    return null
  }

  const dueStatus = getDueStatus()

  const getCardBorderClass = () => {
    if (isEditing) return "border-primary/40"
    if (dueStatus === "overdue") return "border-red-400/60"
    if (dueStatus === "due-today") return "border-amber-400/60"
    return "border-border/80"
  }

  const getMoveOptions = () => {
    const options: { label: string; status: Status }[] = []
    if (task.status !== "todo") options.push({ label: "Move to Todo", status: "todo" })
    if (task.status !== "in-progress") options.push({ label: "Move to In Progress", status: "in-progress" })
    if (task.status !== "done") options.push({ label: "Move to Done", status: "done" })
    return options
  }

  const handleStartEdit = () => {
    setEditTitle(task.title)
    setEditDescription(task.description || "")
    setEditPriority(task.priority)
    setEditDueDate(task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : "")
    setEditTags(task.tags?.join(", ") || "")
    setIsEditing(true)
  }

  const handleSave = () => {
    if (!editTitle.trim()) return
    const parsedTags = editTags.trim() ? editTags.split(",").map(t => t.trim()).filter(Boolean) : undefined
    onEdit?.(
      task.id,
      editTitle.trim(),
      editPriority,
      editDescription.trim() || undefined,
      editDueDate ? new Date(editDueDate) : undefined,
      parsedTags
    )
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  // Inline edit form
  if (isEditing) {
    return (
      <div className={`bg-card rounded-xl border ${getCardBorderClass()} p-3.5 shadow-md transition-all duration-200`}>
        <div className="space-y-3">
          {/* Title input */}
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title..."
            className="h-10 rounded-lg border-border bg-background text-[14px] focus-visible:ring-2 focus-visible:ring-primary/20"
            autoFocus
          />

          {/* Description input */}
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description (optional)..."
            rows={2}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-[13px] placeholder:text-muted-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 resize-none"
          />

          {/* Priority select */}
          <Select value={editPriority} onValueChange={(v) => setEditPriority(v as Priority)}>
            <SelectTrigger className="h-10 rounded-lg border-border bg-background text-[13px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>

          {/* Tags input */}
          <Input
            value={editTags}
            onChange={(e) => setEditTags(e.target.value)}
            placeholder="Tags (comma separated)..."
            className="h-9 rounded-lg border-border bg-background text-[13px] focus-visible:ring-2 focus-visible:ring-primary/20"
          />

          {/* Due Date input */}
          <div>
            <label className="text-[11px] text-muted-foreground mb-1 block">Due Date</label>
            <div className="relative">
              <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/50" />
              <Input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="h-9 pl-8 rounded-lg border-border bg-background text-[12px]"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              className="flex-1 h-9 rounded-lg bg-foreground text-background text-[13px] font-semibold hover:bg-foreground/90"
            >
              Save
            </Button>
            <Button
              onClick={handleCancel}
              variant="outline"
              className="flex-1 h-9 rounded-lg text-[13px]"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`group bg-card rounded-xl border ${getCardBorderClass()} p-3.5 shadow-sm hover:shadow-md hover:border-border transition-all duration-200 cursor-grab active:cursor-grabbing`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-[14px] font-medium text-foreground leading-snug mb-2">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-[12px] text-muted-foreground mb-2 line-clamp-2">
              {task.description}
            </p>
          )}
          {/* Date row with due status */}
          {task.dueDate && (
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className={`flex items-center gap-1.5 text-[11px] ${
                dueStatus === "overdue" ? "text-red-500" : 
                dueStatus === "due-today" ? "text-amber-600" : 
                "text-muted-foreground"
              }`}>
                {dueStatus === "overdue" && <AlertTriangle className="w-3 h-3" />}
                <Calendar className="w-3 h-3" />
                <span>
                  {formatDate(task.dueDate)}
                </span>
                {dueStatus === "overdue" && (
                  <span className="font-medium text-red-500 ml-1">Overdue</span>
                )}
                {dueStatus === "due-today" && (
                  <span className="font-medium text-amber-600 ml-1">Due today</span>
                )}
              </div>
            </div>
          )}
          <div className="flex items-center flex-wrap gap-1.5">
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${priority.className}`}
            >
              {priority.label}
            </span>
            {task.tags && task.tags.length > 0 && task.tags.map((tag, index) => (
              <span
                key={index}
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-accent text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="text-[10px] text-muted-foreground/60 mt-2">
            Created {formatDate(task.createdAt)}
          </div>
        </div>

        {/* 3-dot menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              onClick={(e) => e.stopPropagation()}
              className="p-1 rounded-md text-muted-foreground/40 hover:text-muted-foreground hover:bg-accent/60 transition-all duration-150 opacity-0 group-hover:opacity-100"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44 rounded-xl">
            {onMove && getMoveOptions().map((option) => (
              <DropdownMenuItem
                key={option.status}
                onClick={(e) => {
                  e.stopPropagation()
                  onMove(task.id, option.status)
                }}
                className="gap-2 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                {option.label}
              </DropdownMenuItem>
            ))}
            {onMove && <DropdownMenuSeparator />}
            {onEdit && (
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation()
                  handleStartEdit()
                }}
                className="gap-2 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation()
                onDelete(task.id)
              }}
              className="gap-2 text-destructive focus:text-destructive cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
