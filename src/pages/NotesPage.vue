<template>
    <div class="max-w-2xl mx-auto p-8">
        <h1 class="text-3xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">Notes</h1>
        <p class="text-center text-gray-600 dark:text-gray-400 mb-8">Add and manage your personal notes here.</p>

        <div class="mb-6">
            <textarea 
                v-model="newNote"
                placeholder="Write your note here..."
                rows="4"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 resize-none"
            ></textarea>
            <div class="flex justify-between items-center mt-3">
                <button 
                    @click="addNote"
                    class="px-6 py-2 bg-green-500 dark:bg-green-600 text-white rounded-lg hover:bg-green-600 dark:hover:bg-green-700 transition-colors duration-200 font-medium shadow-sm"
                >
                    Add Note
                </button>
                
                <!-- Notes Stats -->
                <div v-if="notesCount > 0" class="flex items-center gap-4">
                    <span class="text-sm text-gray-600 dark:text-gray-400">
                        {{ notesCount }} {{ notesCount === 1 ? 'note' : 'notes' }}
                    </span>
                    <button 
                        @click="clearAllNotes"
                        class="px-3 py-1 bg-red-500 dark:bg-red-600 text-white text-sm rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors duration-200"
                    >
                        Clear All
                    </button>
                </div>
            </div>
        </div>

        <div class="space-y-3">
            <NoteItem
                v-for="(note,index) in notes"
                :key="index"
                :note="note"
                @delete="deleteNote(index)"
            />
        </div>
    </div>
</template>

<script setup>
import { useNotesStore } from '../stores/notesStore.js'
import NoteItem from '../components/NoteItem.vue'

// Use notes store
const notesStore = useNotesStore()
const { 
  notes, 
  newNote, 
  addNote, 
  deleteNote,
  notesCount,
  clearAllNotes
} = notesStore
</script>

<style scoped>
/* Tailwind CSS classes are used instead of custom styles */
</style>