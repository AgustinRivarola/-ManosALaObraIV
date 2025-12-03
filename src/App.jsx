import { useState } from 'react'
import styles from './App.module.scss' // Importamos los estilos del contenedor
import Header from './components/Header/index.jsx'
import TaskInput from './components/TaskInput/index.jsx'
import TaskList from './components/TaskList/index.jsx'

function App() {
  // 1. ESTADO: La lista de tareas (Arrancamos con algunas de prueba para ver el diseño)
  const [tasks, setTasks] = useState([
    { id: 1, name: "Task N", isCompleted: false },
    { id: 2, name: "Task N-1", isCompleted: false },
    { id: 3, name: "Completed Task N-2", isCompleted: true },
  ])

  // 2. ESTADO: El texto del input
  const [newTaskName, setNewTaskName] = useState('')

  // 3. LÓGICA: Agregar Tarea
  const handleAddTask = () => {
    if (newTaskName.trim() === '') return // Evitar tareas vacías

    const newTask = {
      id: Date.now(),
      name: newTaskName,
      isCompleted: false
    }

    // Agregamos la nueva tarea al principio
    setTasks([newTask, ...tasks]) 
    setNewTaskName('') // Limpiamos el input
  }

  // 4. LÓGICA: Eliminar Tarea
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  // 5. LÓGICA: Tachar/Destachar
  const handleToggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
    ))
  }

  return (
    // Usamos la clase .container definida en App.module.scss 
    <div className={styles.container}>
      
      <Header title="Lista de Tareas de Agus" />
      
      <TaskInput 
        taskName={newTaskName} 
        setTaskName={setNewTaskName} 
        onAddTask={handleAddTask} 
      />
      
      <TaskList 
        tasks={tasks} 
        onDelete={handleDeleteTask} 
        onToggle={handleToggleTask}
      />
      
    </div>
  )
}

export default App