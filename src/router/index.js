/*
URL 뭐로 할지?
    /list
    /detail/:id
URL ↔ 어떤 View?
*/
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/:id',
        name: 'detail',
        component: () => import('../views/DetailView.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
