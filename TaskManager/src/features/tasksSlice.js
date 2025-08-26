import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [
    {
      id: 'seed-1',
      title: 'Learn React',
      description: 'Finish the basics: components, props, state.',
      dueDate: '2025-09-15',
      completed: false,
    },
    {
      id: 'seed-2',
      title: 'Build this Task App',
      description: 'Wire Redux, forms, routing, and persistence.',
      dueDate: '2025-09-20',
      completed: true,
    },
  ],
  filter: 'all', // 'all' | 'pending' | 'completed'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      prepare(task) {
        return { payload: { ...task, id: nanoid(), completed: false } }
      },
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
    },
    updateTask(state, action) {
      const { id, updates } = action.payload
      const idx = state.items.findIndex(t => t.id === id)
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...updates }
    },
    deleteTask(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload)
    },
    toggleComplete(state, action) {
      const t = state.items.find(x => x.id === action.payload)
      if (t) t.completed = !t.completed
    },
    setFilter(state, action) {
      state.filter = action.payload // 'all' | 'pending' | 'completed'
    },
  },
})

export const { addTask, updateTask, deleteTask, toggleComplete, setFilter } =
  tasksSlice.actions

// Selectors
export const selectTasks = state => state.tasks.items
export const selectFilter = state => state.tasks.filter
export const selectFilteredTasks = state => {
  const items = selectTasks(state)
  const f = selectFilter(state)
  if (f === 'pending') return items.filter(t => !t.completed)
  if (f === 'completed') return items.filter(t => t.completed)
  return items
}

export default tasksSlice.reducer
