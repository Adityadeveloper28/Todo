import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'

export const useNotesStore = defineStore('notes', () => {
  // State
  const notes = ref([])
  const newNote = ref('')

  // Load notes from localStorage on store initialization
  const loadNotes = () => {
    const saved = localStorage.getItem('notes')
    if (saved) {
      notes.value = JSON.parse(saved)
    }
  }

  // Save notes to localStorage whenever notes change
  watch(notes, () => {
    localStorage.setItem('notes', JSON.stringify(notes.value))
  }, { deep: true })

  // Actions
  const addNote = () => {
    if (!newNote.value.trim()) return
    
    notes.value.push({
      id: Date.now(), // Add unique ID
      text: newNote.value,
      date: new Date().toLocaleString(),
      createdAt: new Date().toISOString()
    })
    newNote.value = ''
  }

  const deleteNote = (index) => {
    notes.value.splice(index, 1)
  }

  const updateNote = (index, newText) => {
    notes.value[index].text = newText
    notes.value[index].updatedAt = new Date().toISOString()
  }

  const clearAllNotes = () => {
    notes.value = []
  }

  const searchNotes = (searchTerm) => {
    if (!searchTerm.trim()) return notes.value
    
    return notes.value.filter(note => 
      note.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  // Getters
  const notesCount = computed(() => notes.value.length)
  const recentNotes = computed(() => 
    [...notes.value].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  )

  // Initialize store
  loadNotes()

  return {
    // State
    notes,
    newNote,
    // Actions
    addNote,
    deleteNote,
    updateNote,
    clearAllNotes,
    searchNotes,
    loadNotes,
    // Getters
    notesCount,
    recentNotes
  }
})
