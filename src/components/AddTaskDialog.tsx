import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Priority } from "@/types/task"

interface AddTaskDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (title: string, priority: Priority, description?: string, dueDate?: Date, tags?: string[]) => void
}

export default function AddTaskDialog({
  open,
  onOpenChange,
  onAdd,
}: AddTaskDialogProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<Priority>("medium")
  const [dueDate, setDueDate] = useState("")
  const [tags, setTags] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      setError("Task title is required")
      return
    }

    const parsedTags = tags.trim() ? tags.split(",").map(t => t.trim()).filter(Boolean) : undefined
    onAdd(
      title.trim(), 
      priority,
      description.trim() || undefined,
      dueDate ? new Date(dueDate) : undefined,
      parsedTags
    )
    setTitle("")
    setDescription("")
    setPriority("medium")
    setDueDate("")
    setTags("")
    setError("")
    onOpenChange(false)
  }

  const handleClose = () => {
    setTitle("")
    setDescription("")
    setPriority("medium")
    setDueDate("")
    setTags("")
    setError("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-100 rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-[18px] font-bold">Add New Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-[13px] font-semibold">
              Task Title
            </Label>
            <Input
              id="title"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (error) setError("")
              }}
              className="h-11 rounded-xl border-border bg-accent/30 placeholder:text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-primary/20"
            />
            {error && (
              <p className="text-[12px] text-destructive font-medium">{error}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[13px] font-semibold">
              Description
            </Label>
            <textarea
              id="description"
              placeholder="Enter task description (optional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-border bg-accent/30 px-3 py-2 text-sm placeholder:text-muted-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[13px] font-semibold">Priority</Label>
            <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
              <SelectTrigger className="h-11 rounded-xl border-border bg-accent/30 focus:ring-2 focus:ring-primary/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags" className="text-[13px] font-semibold">
              Tags
            </Label>
            <Input
              id="tags"
              placeholder="Enter tags separated by commas..."
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="h-11 rounded-xl border-border bg-accent/30 placeholder:text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate" className="text-[13px] font-semibold">
              Due Date
            </Label>
            <Input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-11 rounded-xl border-border bg-accent/30 focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-xl bg-foreground text-background hover:bg-foreground/90"
            >
              Add Task
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
