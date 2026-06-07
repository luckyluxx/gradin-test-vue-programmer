import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { useAppStore } from '@/stores/useAppStore'
import { hasValue } from '@/utility/utils'
import { piniaInstance } from '../pinia'

const app = useAppStore(piniaInstance)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: () => {
        if (app.isLoggedIn)
          return { name: 'chat' } // should be firstMenu
        else
          return { name: 'login' }
      },
    },
    ...routes,
  ],
})

// navigation guard
router.beforeEach((to) => {
  const { authRequired } = to.meta || {}

  if (hasValue(authRequired) && !app.isLoggedIn)
    return { name: 'login' }

  return true
})

export { router }
