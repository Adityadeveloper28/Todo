<template>
    <div class="relative p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md dark:hover:shadow-lg transition-all duration-200">
        <p class="text-gray-800 dark:text-gray-200 mb-2 pr-16">{{ note.text }}</p>
        <small class="text-gray-500 dark:text-gray-400 text-sm">{{ note.date }}</small>
        <button 
            @click="$emit('delete')"
            class="absolute top-3 right-3 px-3 py-1 bg-red-500 dark:bg-red-600 text-white text-sm rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors duration-200 font-medium shadow-sm"
        >
            Delete
        </button>
    </div>
</template>


<script setup>
    const props = defineProps({
        note: {
            type: Object,
            required: true
        }
    });
</script>


<style scoped>
/* Tailwind CSS classes are used instead of custom styles */
</style>