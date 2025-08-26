import { useEffect, useState } from 'react'

export default function TaskForm({ initialValues, onSubmit, submitLabel = 'Save' }) {
  const [title, setTitle] = useState(initialValues?.title || '')
  const [description, setDescription] = useState(initialValues?.description || '')
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '')

  // Sync form fields if initialValues change
  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title || '')
      setDescription(initialValues.description || '')
      setDueDate(initialValues.dueDate || '')
    }
  }, [initialValues])

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      alert('Title is required')
      return
    }
    onSubmit({ title: title.trim(), description: description.trim(), dueDate })
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
      <label>
        <div>Title *</div>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g., Finish assignment"
          style={inputStyle}
        />
      </label>

      <label>
        <div>Description</div>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Optional details…"
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </label>

      <label>
        <div>Due date</div>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          style={inputStyle}
        />
      </label>

      <button type="submit" className="primary">{submitLabel}</button>
    </form>
  )
}

const inputStyle = {
  width: '100%',
  padding: '8px 10px',
  borderRadius: 8,
  border: '1px solid #ddd',
  outline: 'none',
}
