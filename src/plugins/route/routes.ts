// import type { Menu } from '@/types/types'
import ChatPage from '@/pages/ChatPage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import type { RouterOptions } from 'vue-router'

// done
export const routes: RouterOptions['routes'] = [
  {
    name: 'login',
    path: '/login',
    component: LoginPage,
    meta: {
      authRequired: false,
    },
  },
  {
    name: 'chat',
    path: '/chat',
    component: ChatPage,
    meta: {
      authRequired: true,
    },
  },
]
