<template>
    <div class="max-w-2xl mx-auto p-8">
        <h1 class="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">Todo List</h1>
        <div class="flex gap-2 mb-6">
            <input
                v-model="newTodo"
                @keyup.enter="addTodo"
                placeholder="Add a new todo"
                class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
            <button 
                @click="addTodo"
                class="px-6 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors duration-200 font-medium shadow-sm"
            >
                Add Todo
            </button>
        </div>

        <!-- Todo Stats -->
        <div v-if="todoCount > 0" class="mb-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div class="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                <span>Total: {{ todoCount }}</span>
                <span>Active: {{ activeCount }}</span>
                <span>Completed: {{ completedCount }}</span>
                <button 
                    v-if="completedCount > 0"
                    @click="clearCompleted"
                    class="px-3 py-1 bg-red-500 dark:bg-red-600 text-white text-xs rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors duration-200"
                >
                    Clear Completed
                </button>
            </div>
        </div>
        <ul class="space-y-3">
            <TodoItem
                v-for="(todo,index) in todos"
                :key="index"
                :todo="todo"
                @delete="deleteTodo(index)"
                @toggle="toggleTodo(index)"
            />
        </ul>
    </div>
</template>



<script setup>
import { useTodoStore } from '../stores/todoStore.js'
import TodoItem from '../components/TodoItem.vue'

// Use todo store
const todoStore = useTodoStore()
const { 
  todos, 
  newTodo, 
  addTodo, 
  deleteTodo, 
  toggleTodo,
  todoCount,
  completedCount,
  activeCount,
  clearCompleted
} = todoStore
</script>


<style scoped>
/* Tailwind CSS classes are used instead of custom styles */
</style>
