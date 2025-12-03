import TaskItem from "../TaskItem/index.jsx"

function TaskList({ tasks, onDelete, onToggle }) {
  
  // Renderizado condicional si la lista está vacía
  if (tasks.length === 0) {
    return <p style={{textAlign: 'center'}}>¡No hay tareas pendientes! </p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} // Key obligatoria
          id={task.id}
          name={task.name} 
          isCompleted={task.isCompleted}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}
export default TaskList