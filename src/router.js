import {createRouter, createWebHistory} from 'vue-router'
import TodoPage from './pages/TodoPage.vue'
import NotesPage from './pages/NotesPage.vue'


const routes = [
    {path:"/",redirect:"/todo"},
    {path:"/todo",component:TodoPage},
    {path:"/notes",component:NotesPage}
];

const router = createRouter({
    history:createWebHistory(), 
    routes,
});

export default router;