
# Vue Todo & Notes App 📝

A modern, full-featured todo and notes application built with Vue.js 3, featuring dark theme support and state management with Pinia.

## ✨ Features

### 📋 Todo Management
- ✅ Add, edit, and delete todos
- 🔄 Toggle todo completion status
- 📊 Real-time statistics (total, active, completed)
- 🧹 Clear all completed todos
- 💾 Persistent storage with localStorage

### 📄 Notes Management
- ➕ Create and delete notes
- 📅 Automatic timestamp tracking
- 📈 Notes counter and management
- 🗑️ Clear all notes functionality
- 💾 Persistent storage with localStorage

### 🎨 User Interface
- 🌙 Dark/Light theme toggle with system preference detection
- 📱 Responsive design with Tailwind CSS
- ⚡ Smooth transitions and hover effects
- 🎯 Modern, clean UI with proper accessibility
- 🔄 Real-time theme persistence

### 🏪 State Management
- 📦 Centralized state with Pinia stores
- 🔄 Reactive data binding
- 💾 Automatic localStorage synchronization
- 🧠 Computed properties for derived state
- 🛠️ Modular store architecture

## 🛠️ Technologies Used

### Core Framework
- **Vue.js 3** `^3.5.24` - Progressive JavaScript framework
- **Vue Router** `^4.6.3` - Client-side routing
- **Vite** `^7.2.4` - Fast build tool and development server

### State Management
- **Pinia** - Official Vue state management library
- **Composition API** - Vue 3's reactive composition system

### Styling & UI
- **Tailwind CSS** `^4.1.17` - Utility-first CSS framework
- **@tailwindcss/vite** `^4.1.17` - Vite plugin for Tailwind
- **PostCSS** `^8.5.6` - CSS post-processor
- **Autoprefixer** `^10.4.22` - CSS vendor prefixes

### Development Tools
- **@vitejs/plugin-vue** `^6.0.1` - Vue SFC support for Vite
- **Hot Module Replacement (HMR)** - Live reloading during development

## 📁 Project Structure

```
vue-todo-notes/
├── public/
│   └── vite.svg                    # Vite logo
├── src/
│   ├── assets/
│   │   └── vue.svg                 # Vue logo
│   ├── components/
│   │   ├── HelloWorld.vue          # Example component
│   │   ├── TodoItem.vue            # Todo list item component
│   │   └── NoteItem.vue            # Note item component
│   ├── pages/
│   │   ├── TodoPage.vue            # Todo management page
│   │   └── NotesPage.vue           # Notes management page
│   ├── stores/
│   │   ├── index.js                # Store exports
│   │   ├── todoStore.js            # Todo state management
│   │   ├── notesStore.js           # Notes state management
│   │   └── themeStore.js           # Theme state management
│   ├── App.vue                     # Root component with navigation
│   ├── main.js                     # Application entry point
│   ├── router.js                   # Route configuration
│   └── style.css                   # Global styles with Tailwind
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
└── README.md                       # Project documentation
```

## 🏪 Store Architecture

### Todo Store (`todoStore.js`)
- **State**: `todos`, `newTodo`
- **Actions**: `addTodo()`, `deleteTodo()`, `toggleTodo()`, `clearCompleted()`
- **Getters**: `completedTodos`, `activeTodos`, `todoCount`, `completedCount`

### Notes Store (`notesStore.js`)
- **State**: `notes`, `newNote`
- **Actions**: `addNote()`, `deleteNote()`, `clearAllNotes()`, `searchNotes()`
- **Getters**: `notesCount`, `recentNotes`

### Theme Store (`themeStore.js`)
- **State**: `isDark`
- **Actions**: `toggleTheme()`, `setTheme()`, `loadTheme()`
- **Features**: System preference detection, localStorage persistence

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vue-todo-notes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎯 Vue.js 3 Features Used

### Composition API
- `<script setup>` - Simplified component syntax
- `ref()` - Reactive references
- `reactive()` - Reactive objects
- `computed()` - Computed properties
- `watch()` - Reactive watchers
- `onMounted()` - Lifecycle hooks

### Vue Router
- **Route Definition**: `/todo` and `/notes` routes
- **Navigation**: `router-link` components with active states
- **Route Guards**: Client-side navigation

### Component Features
- **Props**: Component data passing
- **Emits**: Custom event handling
- **Slots**: Content projection (ready for implementation)
- **Scoped Styles**: Component-specific CSS

### Reactivity System
- **Reactive Data**: Automatic UI updates
- **Two-way Binding**: `v-model` for form inputs
- **Event Handling**: `@click`, `@keyup` event listeners
- **Conditional Rendering**: `v-if`, `v-for` directives

## 🎨 Styling Features

### Tailwind CSS Classes Used
- **Layout**: `flex`, `grid`, `max-w-*`, `mx-auto`, `p-*`, `m-*`
- **Colors**: `bg-*`, `text-*`, `border-*` with dark mode variants
- **Effects**: `shadow-*`, `hover:*`, `focus:*`, `transition-*`
- **Responsive**: Built-in responsive design utilities
- **Dark Mode**: `dark:*` prefix for dark theme variants

### Theme System
- **CSS Variables**: Dynamic color switching
- **System Detection**: Respects OS theme preference
- **Smooth Transitions**: 300ms color transitions
- **Accessibility**: Proper contrast ratios in both themes

## 🔧 Configuration Files

### `vite.config.js`
```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

### `package.json` Scripts
- `dev` - Start development server
- `build` - Build for production
- `preview` - Preview production build

## 🚀 Deployment

The app can be deployed to any static hosting service:
- **Vercel**: Zero-config deployment
- **Netlify**: Drag & drop deployment
- **GitHub Pages**: Free static hosting
- **Firebase Hosting**: Google's hosting service

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using Vue.js 3, Tailwind CSS, and Pinia**
