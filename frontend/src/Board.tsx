import { useEffect, useState } from 'react'
import { completeTask, listTasks, startTask, type Task } from './api/tasks.ts';
import BoardColumn from './BoardColumn.tsx'
import './Board.css'

type BoardProps = {
  title?: string
}

type TaskAction = {
  label: string;
  updateTask: (taskId: string) => Promise<Task>;
  errorMessage: string;
};

const columns: { title: string; status: Task['status']; action?: TaskAction }[] = [
  {
    title: 'Open',
    status: 'open',
    action: {
      label: 'Start task',
      updateTask: startTask,
      errorMessage: 'Could not start the task',
    },
  },
  {
    title: 'In Progress',
    status: 'in-progress',
    action: {
      label: 'Complete task',
      updateTask: completeTask,
      errorMessage: 'Could not complete the task',
    },
  },
  { title: 'Done', status: 'done' },
];

export default function Board({ title }: BoardProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string>()

  useEffect(() => {
    let active = true

    void listTasks().then(
      (loadedTasks) => {
        if (active) {
          setTasks(loadedTasks);
          setIsLoading(false);
        }
      },
      () => {
        if (active) {
          setError('Could not load tasks');
          setIsLoading(false);
        }
      }
    )

    return () => {
      active = false;
    }
  }, [])

  async function handleTaskAction(taskId: string, action: TaskAction) {
    setError(undefined);

    try {
      const updatedTask = await action.updateTask(taskId);
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
      );
    } catch {
      setError(action.errorMessage);
    }
  }

  return (
    <div className="board-container">
      {title && <h1>{title}</h1>}
      {isLoading && <p role="status">Loading tasks...</p>}
      {error && <p role="alert">{error}</p>}

      <div className="board-columns">
        {columns.map(({ title, status, action }) => (
          <BoardColumn
            key={status}
            title={title}
            tasks={tasks.filter((task) => task.status === status)}
            taskAction={action && {
              label: action.label,
              onClick: (taskId) => void handleTaskAction(taskId, action),
            }}
          />
        ))}
      </div>
    </div>
  )
}
