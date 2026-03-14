<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/libs/firebase";

const router = useRouter();
const memo = ref("");
const loading = ref(true);

async function loadMemo() {
  const user = auth.currentUser;
  if (!user) return;

  const refDoc = doc(db, "users", user.uid, "private", "memo");
  const snapshot = await getDoc(refDoc);

  if (snapshot.exists()) {
    memo.value = snapshot.data().text ?? "";
  }

  loading.value = false;
}

async function saveMemo() {
  const user = auth.currentUser;
  if (!user) return;

  const refDoc = doc(db, "users", user.uid, "private", "memo");
  await setDoc(refDoc, {
    text: memo.value,
    updatedAt: new Date().toISOString(),
  });
}

async function logout() {
  await signOut(auth);
  router.push("/login");
}

onMounted(() => {
  loadMemo();
});
</script>

<template>
  <main class="home-page">
    <h1>マイページ</h1>

    <p v-if="auth.currentUser">UID: {{ auth.currentUser.uid }}</p>

    <div v-if="loading">読み込み中...</div>

    <template v-else>
      <textarea v-model="memo" rows="8" />
      <div class="actions">
        <button @click="saveMemo">保存</button>
        <button @click="logout">ログアウト</button>
      </div>
    </template>
  </main>
</template>

<style scoped>
.home-page {
  max-width: 640px;
  margin: 48px auto;
  padding: 24px;
}
textarea {
  width: 100%;
  box-sizing: border-box;
}
.actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
</style>
