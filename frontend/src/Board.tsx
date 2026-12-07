type BoardProps = {
  title?: string
}

export default function Board({ title }: BoardProps) {
  return (
    <div className="board-container">
     {title && <h1>{title}</h1>}
      
      <section>
        <h2>Open</h2>
        <ul>
          <li>Design the home page</li>
        </ul>
      </section>
      
      <section>
        <h2>In Progress</h2>
      </section>
      
      <section>
        <h2>Done</h2>
      </section>
    </div>
  )
}
