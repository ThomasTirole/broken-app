import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '../views/TabsPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/tabs/browse'
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/browse'
      },
      {
        path: 'browse',
        component: () => import('@/views/BrowseListPage.vue')
      },
      {
        path: 'browse/:id',
        component: () => import('@/views/SpotDetailPage.vue')
      },
      {
        path: 'favorites',
        component: () => import('@/views/FavoritesPage.vue')
      },
      {
        path: 'favorites/:id',
        component: () => import('@/views/SpotDetailPage.vue')
      },
      {
        path: 'about',
        component: () => import('@/views/AboutPage.vue')
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
