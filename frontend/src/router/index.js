import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/mall',
    name: 'mall',
    component: () => import('../views/MallView.vue')
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: () => import('../views/ProductDetailView.vue')
  },
  {
    path: '/live',
    name: 'live',
    component: () => import('../views/LiveView.vue')
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('../views/CartView.vue')
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('../views/CheckoutView.vue')
  },
  {
    path: '/orders',
    name: 'orders',
    component: () => import('../views/OrdersView.vue')
  },
  {
    path: '/coupons',
    name: 'coupons',
    component: () => import('../views/CouponsView.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/ProfileView.vue')
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('../views/AdminLoginView.vue')
  },
  {
    path: '/admin',
    name: 'admin-layout',
    component: () => import('../views/AdminLayoutView.vue'),
    meta: { requiresAdmin: true },
    children: [
      {
        path: '',
        redirect: '/admin/dashboard'
      },
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: () => import('../views/AdminDashboardView.vue')
      },
      {
        path: 'products',
        name: 'admin-products',
        component: () => import('../views/AdminProductsView.vue')
      },
      {
        path: 'videos',
        name: 'admin-videos',
        component: () => import('../views/AdminVideosView.vue')
      },
      {
        path: 'live-schedule',
        name: 'admin-live-schedule',
        component: () => import('../views/AdminLiveScheduleView.vue')
      },
      {
        path: 'merchants',
        name: 'admin-merchants',
        component: () => import('../views/AdminMerchantsView.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAdmin) {
    const session = localStorage.getItem('agri_chain_admin_session')
    if (!session) {
      return next({ name: 'admin-login' })
    }
  }
  next()
})

export default router
