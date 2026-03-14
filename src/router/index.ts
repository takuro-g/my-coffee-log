import { createRouter, createWebHistory } from "vue-router";
import { onAuthStateChanged } from "firebase/auth";

import LoginView from "@/views/LoginView.vue";
import HomeView from "@/views/HomeView.vue";
import { auth } from "@/libs/firebase";

function waitForAuthInit() {
  return new Promise<void>((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, () => {
      unsubscribe();
      resolve();
    });
  });
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },
    {
      path: "/",
      name: "home",
      component: HomeView,
      meta: { requiresAuth: true },
    },
  ],
});

router.beforeEach(async (to) => {
  await waitForAuthInit();

  const isLoggedIn = !!auth.currentUser;

  if (to.meta.requiresAuth && !isLoggedIn) {
    return "/login";
  }

  if (to.path === "/login" && isLoggedIn) {
    return "/";
  }
});

export default router;
