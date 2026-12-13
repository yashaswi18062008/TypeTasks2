export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

export function addTask(tasks: Task[], title: string): Task[] {
  const usedIds = new Set(tasks.map((task) => task.id));
  let id = 1;

  while (usedIds.has(id)) {
    id += 1;
  }

  return [...tasks, { id, title, status: "todo" }];
}

export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, status: "done" } : task,
  );
}

export function filterByStatus(
  tasks: Task[],
  status: TaskStatus,
): Task[] {
  return tasks.filter((task) => task.status === status);
}

export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function advanceTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => {
    if (task.id !== id) {
      return task;
    }

    const status =
      task.status === "todo"
        ? "in-progress"
        : task.status === "in-progress"
          ? "done"
          : "done";

    return { ...task, status };
  });
}

export function countByStatus(
  tasks: Task[],
  status: TaskStatus,
): number {
  return tasks.filter((task) => task.status === status).length;
}
