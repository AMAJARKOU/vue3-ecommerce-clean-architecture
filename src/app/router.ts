import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: () => import("@/ui/pages/HomePage.vue")
        },
        {
            path: '/products',
            component: () => import('@/ui/pages/ProductsPage.vue')
        },
        {
            path:'/products/:id',
            component: () => import('@/ui/pages/ProductDetailsPage.vue')
        },
        {
            path: '/cart',
            component: () => import('@/ui/pages/CartPage.vue')
        }
    ]
});