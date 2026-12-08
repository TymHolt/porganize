import { useEffect, useState } from 'react'
import { listTasks, startTask, type Task } from './api/tasks.ts'
import BoardColumn from './BoardColumn.tsx'
import './Board.css'

type BoardProps = {
  title?: string
}

const columns: { title: string; status: Task['status'] }[] = [
  { title: 'Open', status: 'open' },
  { title: 'In Progress', status: 'in-progress' },
  { title: 'Done', status: 'done' },
]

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

  async function handleStartTask(taskId: string) {
    setError(undefined);

    try {
      const updatedTask = await startTask(taskId);
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
      );
    } catch {
      setError('Could not start the task');
    }
  }

  return (
    <div className="board-container">
      {title && <h1>{title}</h1>}
      {isLoading && <p role="status">Loading tasks...</p>}
      {error && <p role="alert">{error}</p>}

      <div className="board-columns">
        {columns.map((column) => (
          <BoardColumn
            key={column.status}
            title={column.title}
            tasks={tasks.filter((task) => task.status === column.status)}
            onStartTask={column.status === 'open' ? handleStartTask : undefined}
          />
        ))}
      </div>
    </div>
  )
}
