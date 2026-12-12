import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SignupView from '../views/SignupView.vue'
import LoginView from '../views/LoginView.vue'
import aPost from '../views/aPost.vue'
import Contacts from '../views/Contacts.vue'
import addPost from '../views/addPost.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true }
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignupView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/aPost/:id',
      name: 'aPost',
      component: aPost,
      meta: { requiresAuth: true }
    },
    {
      path: '/addPost',
      name: 'addPost',
      component: addPost,
      meta: { requiresAuth: true }
    },
    {
      path: '/contacts',
      name: 'contacts',
      component: Contacts
    }
  ],
})

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    try {
      const response = await fetch('http://localhost:3000/auth/check', {
        credentials: 'include'
      })

      if (!response.ok) {
        return '/login'
      }

    } catch (error) {
      return '/login'
    }
  }

  return true
})

export default router