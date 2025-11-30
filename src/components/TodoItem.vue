<template>
    <li class="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-lg transition-all duration-200">
        <input
            type="checkbox"
            :checked="todo.done"
            @change="$emit('toggle')"
            class="w-5 h-5 text-blue-600 dark:text-blue-500 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 dark:focus:ring-blue-400 focus:ring-2"
        />
        <span 
            :class="[
                'grow text-gray-700 dark:text-gray-300',
                todo.done ? 'line-through text-gray-400 dark:text-gray-500' : ''
            ]"
        >
            {{ todo.text }}
        </span>
        <button 
            @click="$emit('delete')"
            class="px-3 py-1 bg-red-500 dark:bg-red-600 text-white text-sm rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors duration-200 font-medium shadow-sm"
        >
            Delete
        </button>
    </li>
</template>


<script setup>  
    const props = defineProps({
        todo: {
            type: Object,
            required: true
        }
    });
</script>

<style scoped>
/* Tailwind CSS classes are used instead of custom styles */
</style>