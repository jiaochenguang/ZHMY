import { createRouter, createWebHashHistory } from 'vue-router'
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
    // 核心修复：返回首页时 完全保留之前的滚动位置
    scrollBehavior(to, from, savedPosition) {
        // 浏览器 后退/前进 → 强制恢复历史位置（核心！）
        if (savedPosition) {
            return savedPosition;
        }

        // 从【任何缓存页】返回到【另一个缓存页】→ 不滚动
        if (to.meta.KeepAlive && from.meta.KeepAlive) {
            return;
        }

        // 其他所有情况 → 回顶部
        return { top: 0 };
    }
})

export default router