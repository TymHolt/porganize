import { useEffect, useState } from 'react'
import { completeTask, createTask, listTasks, startTask, type Task } from './api/tasks.ts';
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
  const [taskTitle, setTaskTitle] = useState('');
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  const canCreateTask = !isLoading && !isCreatingTask && taskTitle.trim().length > 0;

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

  async function handleCreateTask() {
    if (!canCreateTask)
      return;

    setError(undefined);
    setIsCreatingTask(true);

    try {
      const newTask = await createTask(taskTitle);
      setTasks((currentTasks) => [...currentTasks, newTask]);
      setTaskTitle('');
    } catch {
      setError('Could not add the task');
    } finally {
      setIsCreatingTask(false);
    }
  }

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

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleCreateTask();
        }}
      >
        <label>
          Task title{' '}
          <input
            type="text"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
            readOnly={isCreatingTask}
            required
          />
        </label>
        <button type="submit" disabled={!canCreateTask}>
          Add task
        </button>
      </form>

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
