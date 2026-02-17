import { describe, it, expect, beforeEach } from "vitest";
import { useTaskStore } from "@/store/taskStore";

describe("taskStore", () => {
  beforeEach(() => {
    // Reset store to default tasks
    useTaskStore.getState().resetTasks();
    localStorage.clear();
  });

  it("should have default tasks on initialization", () => {
    const { tasks } = useTaskStore.getState();
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].title).toContain("DEMO");
  });

  it("should add a new task", () => {
    const { addTask, tasks: initialTasks } = useTaskStore.getState();
    const initialCount = initialTasks.length;
    
    addTask("New Test Task", "high", "Description", undefined, ["test"]);
    
    const { tasks } = useTaskStore.getState();
    expect(tasks.length).toBe(initialCount + 1);
    expect(tasks.find(t => t.title === "New Test Task")).toBeDefined();
  });

  it("should delete a task", () => {
    const { deleteTask, tasks: initialTasks } = useTaskStore.getState();
    const taskToDelete = initialTasks[0];
    const initialCount = initialTasks.length;
    
    deleteTask(taskToDelete.id);
    
    const { tasks } = useTaskStore.getState();
    expect(tasks.length).toBe(initialCount - 1);
    expect(tasks.find(t => t.id === taskToDelete.id)).toBeUndefined();
  });

  it("should update a task", () => {
    const { updateTask, tasks: initialTasks } = useTaskStore.getState();
    const taskToUpdate = initialTasks[0];
    
    updateTask(taskToUpdate.id, "Updated Title", "low", "Updated description");
    
    const { tasks } = useTaskStore.getState();
    const updated = tasks.find(t => t.id === taskToUpdate.id);
    expect(updated?.title).toBe("Updated Title");
    expect(updated?.priority).toBe("low");
  });

  it("should move a task to a new status", () => {
    const { moveTask, tasks: initialTasks } = useTaskStore.getState();
    const taskToMove = initialTasks.find(t => t.status === "todo");
    
    if (taskToMove) {
      moveTask(taskToMove.id, "done");
      
      const { tasks } = useTaskStore.getState();
      const moved = tasks.find(t => t.id === taskToMove.id);
      expect(moved?.status).toBe("done");
    }
  });

  it("should reset tasks to defaults", () => {
    const { addTask, resetTasks, tasks: initialTasks } = useTaskStore.getState();
    const initialCount = initialTasks.length;
    
    // Add some tasks
    addTask("Extra Task 1", "low");
    addTask("Extra Task 2", "medium");
    
    // Reset
    resetTasks();
    
    const { tasks } = useTaskStore.getState();
    expect(tasks.length).toBe(initialCount);
  });
});
