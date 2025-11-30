import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'

export const useTodoStore = defineStore('todo', () => {
  // State
  const todos = ref([])
  const newTodo = ref('')

  // Load todos from localStorage on store initialization
  const loadTodos = () => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      todos.value = JSON.parse(saved)
    }
  }

  // Save todos to localStorage whenever todos change
  watch(todos, () => {
    localStorage.setItem('todos', JSON.stringify(todos.value))
  }, { deep: true })

  // Actions
  const addTodo = () => {
    if (!newTodo.value.trim()) return
    
    todos.value.push({
      id: Date.now(), // Add unique ID
      text: newTodo.value,
      done: false,
      createdAt: new Date().toISOString()
    })
    newTodo.value = ''
  }

  const deleteTodo = (index) => {
    todos.value.splice(index, 1)
  }

  const toggleTodo = (index) => {
    todos.value[index].done = !todos.value[index].done
    todos.value[index].updatedAt = new Date().toISOString()
  }

  const updateTodoText = (index, newText) => {
    todos.value[index].text = newText
    todos.value[index].updatedAt = new Date().toISOString()
  }

  const clearCompleted = () => {
    todos.value = todos.value.filter(todo => !todo.done)
  }

  // Getters
  const completedTodos = computed(() => todos.value.filter(todo => todo.done))
  const activeTodos = computed(() => todos.value.filter(todo => !todo.done))
  const todoCount = computed(() => todos.value.length)
  const completedCount = computed(() => completedTodos.value.length)
  const activeCount = computed(() => activeTodos.value.length)

  // Initialize store
  loadTodos()

  return {
    // State
    todos,
    newTodo,
    // Actions
    addTodo,
    deleteTodo,
    toggleTodo,
    updateTodoText,
    clearCompleted,
    loadTodos,
    // Getters
    completedTodos,
    activeTodos,
    todoCount,
    completedCount,
    activeCount
  }
})
