import styles from './TaskInput.module.scss';

function TaskInput({ taskName, setTaskName, onAddTask }) {
  const handleChange = (e) => setTaskName(e.target.value);

  return (
    <div className={styles.container}>
      <input 
        type="text" 
        className={styles.input}
        placeholder="Escribe una tarea..." 
        value={taskName}
        onChange={handleChange}
      />
      <button className={styles.addBtn} onClick={onAddTask}>ADD</button>
    </div>
  )
}
export default TaskInput