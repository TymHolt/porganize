type BoardColumnProps = {
  title: string
  tasks: { id: string; title: string }[]
  onStartTask?: (taskId: string) => void
}

export default function BoardColumn({ title, tasks, onStartTask }: BoardColumnProps) {
  return (
    <section>
      <h2>{title}</h2>
      
      {tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title}{' '}
              {onStartTask && (
                <button type="button" onClick={() => onStartTask(task.id)}>
                  Start task
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
