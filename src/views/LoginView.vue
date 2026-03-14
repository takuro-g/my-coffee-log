<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/libs/firebase";

const router = useRouter();

const email = ref("");
const password = ref("");
const mode = ref<"login" | "register">("login");
const loading = ref(false);
const errorMessage = ref("");

async function submit() {
  loading.value = true;
  errorMessage.value = "";

  try {
    if (mode.value === "register") {
      await createUserWithEmailAndPassword(auth, email.value, password.value);
    } else {
      await signInWithEmailAndPassword(auth, email.value, password.value);
    }

    router.push("/");
  } catch (error) {
    if (error instanceof Error) {
      errorMessage.value = error.message;
    } else {
      errorMessage.value = "認証に失敗しました。";
    }
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="login-page">
    <h1>{{ mode === "login" ? "ログイン" : "新規登録" }}</h1>

    <form @submit.prevent="submit" class="form">
      <label>
        メールアドレス
        <input v-model="email" type="email" autocomplete="username" required />
      </label>

      <label>
        パスワード
        <input
          v-model="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? "処理中..." : mode === "login" ? "ログイン" : "新規登録" }}
      </button>

      <button
        type="button"
        @click="mode = mode === 'login' ? 'register' : 'login'"
      >
        {{ mode === "login" ? "新規登録に切り替え" : "ログインに切り替え" }}
      </button>

      <p v-if="errorMessage">{{ errorMessage }}</p>
    </form>
  </main>
</template>

<style scoped>
.login-page {
  max-width: 420px;
  margin: 48px auto;
  padding: 24px;
}
.form {
  display: grid;
  gap: 12px;
}
input {
  width: 100%;
  box-sizing: border-box;
}
</style>
