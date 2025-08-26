import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './features/tasksSlice.js'

// LocalStorage helpers
const LS_KEY = 'task_manager_state_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
}

function saveState(state) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state))
  } catch {}
}

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
  preloadedState: loadState(),
})

// persist on any change
store.subscribe(() => {
  const { tasks } = store.getState()
  saveState({ tasks })
})
