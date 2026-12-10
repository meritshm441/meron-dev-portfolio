import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

/* Case-study and 404 routes are lazy — the home page is the only thing on the
 * critical path, so it is the only view in the entry chunk. */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/work/:slug',
    name: 'case-study',
    component: () => import('@/views/CaseStudyView.vue'),
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      // JS-driven smooth scrolling ignores the CSS reduced-motion override.
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return { el: to.hash, behavior: reduce ? 'auto' : 'smooth' }
    }
    return { top: 0 }
  },
})
