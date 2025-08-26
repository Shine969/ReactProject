import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import TaskForm from './TaskForm.jsx'
import { addTask } from '../features/tasksSlice.js'

export default function AddTask() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleCreate(values) {
    dispatch(addTask(values))
    navigate('/') // go back to list
  }

  return (
    <section>
      <h2 style={{ marginBottom: 8 }}>Add Task</h2>
      <TaskForm onSubmit={handleCreate} submitLabel="Create Task" />
    </section>
  )
}
