type BoardColumnProps = {
  title: string
  tasks: { id: string; title: string }[]
}

export default function BoardColumn({ title, tasks }: BoardColumnProps) {
  return (
    <section>
      <h2>{title}</h2>
      
      {tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
