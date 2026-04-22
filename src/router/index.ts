import { createRouter, createWebHashHistory } from 'vue-router'
const routes: Array<any> = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/Home.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/selectGrade',
        name: 'selectGrade',
        component: () => import('../views/SelectGrade.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/discipline',
        name: 'discipline',
        component: () => import('../views/Discipline.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/explanation',
        name: 'explanation',
        component: () => import('../views/Explanation.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/questions',
        name: 'questions',
        component: () => import('../views/Questions.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/achievement',
        name: 'achievement',
        component: () => import('../views/Achievement.vue'),
        meta: {
            KeepAlive: false
        }
    }




]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router