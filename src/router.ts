import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

/* Home is imported eagerly: it is the landing page for almost every visit,
 * and a lazy import put an extra request hop in front of the hero (LCP).
 * Case-study and 404 routes stay lazy. */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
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
      const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'
      // Home sections mount in stages (and async), so the target may not
      // exist yet: wait for it briefly rather than silently not scrolling.
      return new Promise((resolve) => {
        let tries = 0
        const attempt = () => {
          if (document.querySelector(to.hash) || tries++ > 40) {
            // `top` clears the sticky header — Vue Router scrolls with
            // window.scrollTo, which ignores CSS scroll-padding-top.
            resolve({ el: to.hash, top: 96, behavior })
          } else {
            window.setTimeout(attempt, 50)
          }
        }
        attempt()
      })
    }
    return { top: 0 }
  },
})
