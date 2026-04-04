function TodoFilters({ filter, onFilterChange, activeCount }) {
  const filters = [
    { value: 'all', label: ' Все' },
    { value: 'active', label: ' Активные' },
    { value: 'completed', label: 'Выполненные' }
  ]

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      paddingBottom: '15px',
      borderBottom: '2px solid #e0e0e0'
    }}>
      <span style={{
        background: '#e3f2fd',
        padding: '6px 12px',
        borderRadius: '20px',
        color: '#1976d2',
        fontWeight: 'bold'
      }}>
         Осталось: {activeCount}
      </span>
      <div style={{ display: 'flex', gap: '8px' }}>
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            style={{
              padding: '8px 16px',
              background: filter === f.value ? '#4CAF50' : '#f5f5f5',
              color: filter === f.value ? 'white' : '#666',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TodoFilters