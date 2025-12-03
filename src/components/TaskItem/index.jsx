import styles from './TaskItem.module.scss';

function TaskItem({ id, name, isCompleted, onDelete, onToggle }) {
  return (
    <li className={styles.item}>
      <div className={styles.content}>
        <input 
          type="checkbox" 
          className={styles.checkbox}
          checked={isCompleted} 
          onChange={() => onToggle(id)} 
        />
        {/* Clase condicional para el tachado */}
        <span className={isCompleted ? styles.textCompleted : ''}>
          {name}
        </span>
      </div>
      <button className={styles.deleteBtn} onClick={() => onDelete(id)}>🗑️</button>
    </li>
  )
}
export default TaskItem