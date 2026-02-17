import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskCard from "@/components/TaskCard";
import type { Task } from "@/types/task";

const mockTask: Task = {
  id: "test-1",
  title: "Test Task",
  description: "Test description",
  priority: "medium",
  status: "todo",
  createdAt: new Date("2026-01-15"),
  dueDate: new Date("2026-02-20"),
  tags: ["frontend", "urgent"],
};

const mockDeleteFn = () => {};

describe("TaskCard", () => {
  it("should render task title", () => {
    render(<TaskCard task={mockTask} onDelete={mockDeleteFn} />);
    expect(screen.getByText("Test Task")).toBeInTheDocument();
  });

  it("should render task description", () => {
    render(<TaskCard task={mockTask} onDelete={mockDeleteFn} />);
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("should render priority badge", () => {
    render(<TaskCard task={mockTask} onDelete={mockDeleteFn} />);
    expect(screen.getByText("Medium")).toBeInTheDocument();
  });

  it("should render tags", () => {
    render(<TaskCard task={mockTask} onDelete={mockDeleteFn} />);
    expect(screen.getByText("frontend")).toBeInTheDocument();
    expect(screen.getByText("urgent")).toBeInTheDocument();
  });

  it("should render due date", () => {
    render(<TaskCard task={mockTask} onDelete={mockDeleteFn} />);
    // Due date should be formatted - checking for the date display
    expect(screen.getByText(/Feb 20/i)).toBeInTheDocument();
  });

  it("should render high priority correctly", () => {
    const highPriorityTask: Task = {
      ...mockTask,
      priority: "high",
    };
    render(<TaskCard task={highPriorityTask} onDelete={mockDeleteFn} />);
    expect(screen.getByText("High")).toBeInTheDocument();
  });
});
