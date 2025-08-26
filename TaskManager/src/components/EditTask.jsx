import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import TaskForm from './TaskForm.jsx'
import { selectTasks, updateTask } from '../features/tasksSlice.js'
import { useMemo } from 'react'

export default function EditTask() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const tasks = useSelector(selectTasks)

  const task = useMemo(() => tasks.find(t => t.id === id), [tasks, id])

  function handleUpdate(values) {
    if (!task) return
    dispatch(updateTask({ id: task.id, updates: values }))
    navigate('/')
  }

  if (!task) {
    return <p>Task not found. It may have been deleted.</p>
  }

  return (
    <section>
      <h2 style={{ marginBottom: 8 }}>Edit Task</h2>
      <TaskForm
        initialValues={task}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
      />
    </section>
  )
}
