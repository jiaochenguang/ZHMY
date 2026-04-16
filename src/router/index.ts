import { createRouter, createWebHashHistory } from 'vue-router'
const routes: Array<any> = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/Home.vue'),
        meta: {
            KeepAlive: true
        }
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
    // 核心修复：返回首页时 完全保留之前的滚动位置
    // scrollBehavior(to, from, savedPosition) {
    //     // 浏览器 后退/前进 → 强制恢复历史位置（核心！）
    //     if (savedPosition) {
    //         return savedPosition;
    //     }

    //     // 从【任何缓存页】返回到【另一个缓存页】→ 不滚动
    //     if (to.meta.KeepAlive && from.meta.KeepAlive) {
    //         return;
    //     }

    //     // 其他所有情况 → 回顶部
    //     return { top: 0 };
    // }
})

export default router