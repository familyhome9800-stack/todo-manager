function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      marginBottom: '8px',
      background: task.completed ? '#f8f9fa' : 'white',
      borderRadius: '8px',
      border: '1px solid #e0e0e0'
    }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        style={{ width: '20px', height: '20px', cursor: 'pointer' }}
      />
      <span style={{
        flex: 1,
        textDecoration: task.completed ? 'line-through' : 'none',
        color: task.completed ? '#999' : '#333'
      }}>
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        style={{
          background: '#ff4444',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          padding: '6px 12px',
          cursor: 'pointer'
        }}
      >
        удалить
      </button>
    </li>
  )
}

export default TodoItem