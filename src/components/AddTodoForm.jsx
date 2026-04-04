import { useState } from 'react'

function AddTodoForm({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd(text.trim())
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{
      marginBottom: '20px',
      display: 'flex',
      gap: '10px'
    }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Добавить новую задачу..."
        style={{
          flex: 1,
          padding: '10px',
          border: '2px solid #ddd',
          borderRadius: '8px',
          outline: 'none'
        }}
      />
      <button
        type="submit"
        style={{
          padding: '10px 20px',
          background: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
         Добавить
      </button>
    </form>
  )
}

export default AddTodoForm