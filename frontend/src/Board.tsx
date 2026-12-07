import BoardColumn from './BoardColumn.tsx'
import './Board.css'

type BoardProps = {
  title?: string
}

type Task = {
  id: string
  title: string
  status: 'open' | 'in-progress' | 'done'
}

const columns: { title: string; status: Task['status'] }[] = [
  { title: 'Open', status: 'open' },
  { title: 'In Progress', status: 'in-progress' },
  { title: 'Done', status: 'done' },
]

const tasks: Task[] = [
  { id: '1', title: 'Design the home page', status: 'open' }
]

export default function Board({ title }: BoardProps) {
  return (
    <div className="board-container">
      {title && <h1>{title}</h1>}

      <div className="board-columns">
        {columns.map((column) => (
          <BoardColumn
            key={column.status}
            title={column.title}
            tasks={tasks.filter((task) => task.status === column.status)}
          />
        ))}
      </div>
    </div>
  )
}
