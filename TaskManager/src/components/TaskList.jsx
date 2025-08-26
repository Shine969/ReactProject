import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  selectFilteredTasks,
  selectFilter,
  setFilter,
  toggleComplete,
  deleteTask,
} from '../features/tasksSlice.js'

export default function TaskList() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectFilteredTasks)
  const filter = useSelector(selectFilter)

  return (
    <section>
      <h2 style={{ marginBottom: 8 }}>Your Tasks</h2>

      {/* Filters */}
      <div className="filter-group">
        {['all', 'pending', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => dispatch(setFilter(f))}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p>No tasks yet. <Link to="/add">Create one</Link> ✨</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 10 }}>
          {tasks.map(task => (
            <li
              key={task.id}
              style={{
                border: '1px solid #eee',
                borderRadius: 12,
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => dispatch(toggleComplete(task.id))}
                  />
                  <strong style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                    {task.title}
                  </strong>
                </div>

                <div style={{ color: '#555', marginTop: 6 }}>{task.description}</div>
                {task.dueDate && (
                  <div style={{ fontSize: 12, color: '#777', marginTop: 4 }}>
                    Due: {task.dueDate}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <Link to={`/edit/${task.id}`}>
                  <button className="secondary">Edit</button>
                </Link>
                <button className="danger" onClick={() => dispatch(deleteTask(task.id))}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
