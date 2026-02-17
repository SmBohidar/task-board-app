import { useRef } from "react"
import TaskCard from "./TaskCard"
import type { Task, Status, Priority } from "@/types/task"

interface TaskColumnProps {
  title: string
  status: Status
  tasks: Task[]
  onMove: (taskId: string, newStatus: Status) => void
  onDelete: (taskId: string) => void
  onEdit: (taskId: string, title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => void
}

const statusColors: Record<Status, string> = {
  todo: "bg-slate-500",
  "in-progress": "bg-blue-500",
  done: "bg-emerald-500",
}

export default function TaskColumn({
  title,
  status,
  tasks,
  onMove,
  onDelete,
  onEdit,
}: TaskColumnProps) {
  const columnRef = useRef<HTMLDivElement>(null)
  const dragCounter = useRef(0)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current++
    if (columnRef.current) {
      columnRef.current.classList.add("ring-2", "ring-primary/30")
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current--
    if (dragCounter.current === 0 && columnRef.current) {
      columnRef.current.classList.remove("ring-2", "ring-primary/30")
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current = 0
    if (columnRef.current) {
      columnRef.current.classList.remove("ring-2", "ring-primary/30")
    }
    const taskId = e.dataTransfer.getData("taskId")
    if (taskId) {
      onMove(taskId, status)
    }
  }

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId)
    e.dataTransfer.effectAllowed = "move"
  }

  return (
    <div
      ref={columnRef}
      className="flex-1 min-w-70 bg-accent/20 rounded-2xl border border-border/50 p-4 transition-all duration-200"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
        <h2 className="text-[14px] font-semibold text-foreground">{title}</h2>
        <span className="text-[12px] text-muted-foreground bg-accent/60 rounded-full px-2 py-0.5 ml-auto">
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div className="space-y-2.5 min-h-20">
        {tasks.length === 0 ? (
          <div className="text-[13px] text-muted-foreground/50 text-center py-8 border-2 border-dashed border-border/50 rounded-xl">
            No tasks
          </div>
        ) : (
          <>
            {tasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
              >
                <TaskCard task={task} onDelete={onDelete} onEdit={onEdit} onMove={onMove} />
              </div>
            ))}
            {/* Drop zone hint at bottom */}
            <div className="h-16 border-2 border-dashed border-transparent rounded-xl transition-colors" />
          </>
        )}
      </div>
    </div>
  )
}
