type BoardColumnProps = {
  title: string
  tasks: { id: string; title: string }[]
  taskAction?: {
    label: string;
    onClick: (taskId: string) => void;
  };
};

export default function BoardColumn({ title, tasks, taskAction }: BoardColumnProps) {
  return (
    <section>
      <h2>{title}</h2>
      
      {tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title}{' '}
              {taskAction && (
                <button type="button" onClick={() => taskAction.onClick(task.id)}>
                  {taskAction.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
