import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
const routes: Array<any> = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/Home.vue'),
        meta: {
            KeepAlive: true
        }
    },
    {
        path: '/group',
        name: 'group',
        component: () => import('../views/group.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/groupForm',
        name: 'groupForm',
        component: () => import('../views/groupForm.vue'),
        meta: {
            KeepAlive: true
        }
    },
    {
        path: '/submission',
        name: 'submission',
        component: () => import('../views/submission.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/review',
        name: 'review',
        component: () => import('../views/review.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/workDetail',
        name: 'workDetail',
        component: () => import('../views/workDetail.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/certificate',
        name: 'certificate',
        component: () => import('../views/certificate.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/adress',
        name: 'adress',
        component: () => import('../views/adress.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/payment',
        name: 'payment',
        component: () => import('../views/payment.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/paysuccess',
        name: 'paysuccess',
        component: () => import('../views/paysuccess.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/orderView',
        name: 'orderView',
        component: () => import('../views/orderView.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/logistics',
        name: 'logistics',
        component: () => import('../views/logistics.vue'),
        meta: {
            KeepAlive: false
        }
    },
    // {
    //     path: '/copyright',
    //     name: 'copyright',
    //     component: () => import('../views/copyright.vue'),
    //     meta: {
    //         KeepAlive: false
    //     }
    // },
    // {
    //     path: '/disclaimer',
    //     name: 'disclaimer',
    //     component: () => import('../views/disclaimer.vue'),
    //     meta: {
    //         KeepAlive: false
    //     }
    // },
    {
        path: '/ruleView',
        name: 'ruleView',
        component: () => import('../views/ruleView.vue'),
        meta: {
            KeepAlive: false
        }
    },
    {
        path: '/myWork',
        name: 'myWork',
        component: () => import('../views/myWork.vue'),
        meta: {
            KeepAlive: false
        }
    }


]
const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 }
    },
})
export default router
