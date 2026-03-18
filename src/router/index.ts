import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
const routes: Array<any> = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/Home.vue')
    },
    {
        path: '/group',
        name: 'group',
        component: () => import('../views/group.vue')
    },
    {
        path: '/groupForm',
        name: 'groupForm',
        component: () => import('../views/groupForm.vue')
    },
    {
        path: '/submission',
        name: 'submission',
        component: () => import('../views/submission.vue')
    },
    {
        path: '/review',
        name: 'review',
        component: () => import('../views/review.vue')
    },
    {
        path: '/workDetail',
        name: 'workDetail',
        component: () => import('../views/workDetail.vue')
    },
    {
        path: '/certificate',
        name: 'certificate',
        component: () => import('../views/certificate.vue')
    },
    {
        path: '/adress',
        name: 'adress',
        component: () => import('../views/adress.vue')
    },
    {
        path: '/payment',
        name: 'payment',
        component: () => import('../views/payment.vue')
    },
    {
        path: '/paysuccess',
        name: 'paysuccess',
        component: () => import('../views/paysuccess.vue')
    },
    {
        path: '/orderView',
        name: 'orderView',
        component: () => import('../views/orderView.vue')
    },
    {
        path: '/logistics',
        name: 'logistics',
        component: () => import('../views/logistics.vue')
    },


]
const router = createRouter({
    history: createWebHashHistory(),
    routes
})
export default router
