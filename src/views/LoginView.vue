<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/libs/firebase";

const router = useRouter();

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref("");

async function submit() {
  loading.value = true;
  errorMessage.value = "";

  try {
    await signInWithEmailAndPassword(auth, email.value, password.value);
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
  <main class="page-container">
    <section class="page-card stack-md login-page">
      <header>
        <h1 class="page-title">ログイン</h1>
      </header>
      <form class="stack-md" @submit.prevent="submit">
        <label class="field">
          <span class="field-label">メールアドレス</span>
          <input
            v-model="email"
            type="email"
            autocomplete="username"
            required
            class="input"
          />
        </label>

        <label class="field">
          <span class="field-label">パスワード</span>
          <input
            v-model="password"
            type="password"
            autocomplete="current-password"
            required
            class="input"
          />
        </label>

        <button type="submit" :disabled="loading" class="button">
          {{ loading ? "処理中..." : "ログイン" }}
        </button>

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
      </form>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  max-width: 480px;
}
</style>
