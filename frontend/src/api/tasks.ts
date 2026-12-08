export type Task = {
  id: string
  title: string
  status: 'open' | 'in-progress' | 'done'
}

let tasks: Task[] = [
  { id: '1', title: 'Design the home page', status: 'open' },
]

export async function listTasks(): Promise<Task[]> {
  return tasks;
}

export async function getTask(taskId: string): Promise<Task | undefined> {
  return tasks.find((task) => task.id === taskId);
}

export async function startTask(taskId: string): Promise<Task> {
  const task = await getTask(taskId);

  if (!task)
    throw new Error('Task not found');

  if (task.status !== 'open')
    return task;

  const updatedTask: Task = { ...task, status: 'in-progress' };
  tasks = tasks.map((task) => (task.id === taskId ? updatedTask : task));
  return updatedTask;
}
