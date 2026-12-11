export type Task = {
  id: string
  title: string
  status: 'open' | 'in-progress' | 'done'
}

let tasks: Task[] = [
  { id: '1', title: 'Design the home page', status: 'open' },
]
let nextTaskId = 2;

export async function listTasks(): Promise<Task[]> {
  return tasks;
}

export async function getTask(taskId: string): Promise<Task | undefined> {
  return tasks.find((task) => task.id === taskId);
}

export async function createTask(title: string): Promise<Task> {
  const trimmedTitle = title.trim();
  if (!trimmedTitle)
    throw new Error('Task title is required');

  const task: Task = {
    id: String(nextTaskId),
    title: trimmedTitle,
    status: 'open',
  };

  nextTaskId += 1;
  tasks = [...tasks, task];
  return task;
}

export function startTask(taskId: string): Promise<Task> {
  return transitionTask(taskId, 'open', 'in-progress');
}

export function completeTask(taskId: string): Promise<Task> {
  return transitionTask(taskId, 'in-progress', 'done');
}

async function transitionTask(taskId: string, fromStatus: Task['status'], toStatus: Task['status']): Promise<Task> {
  const task = await getTask(taskId);
  if (!task)
    throw new Error('Task not found');

  if (task.status !== fromStatus)
    return task;

  const updatedTask: Task = { ...task, status: toStatus };
  tasks = tasks.map((currentTask) => {
    if (currentTask.id === taskId)
      return updatedTask;

    return currentTask;
  });
  return updatedTask;
}
