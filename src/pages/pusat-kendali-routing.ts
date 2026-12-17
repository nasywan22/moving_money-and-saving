import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const daftarRute: RouteRecordRaw[] =
[
  {
    path      : '/',
    redirect  : "/WelcomeDanCreateFirstProfile"
  },

  {
    name      : "Halaman Welcome dan Create First Profile",
    path      : "/WelcomeDanCreateFirstProfile",
    component : () => import("./pages/welcome-dan-create-first-profile.vue")
  }
]

const router = createRouter
(
  {
    history : createWebHistory(import.meta.env.BASE_URL),
    routes  : daftarRute
  }
)

export default router
