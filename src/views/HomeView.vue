<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/libs/firebase";

const router = useRouter();
const memo = ref("");
const loading = ref(true);

const coffeeLogs = ref([
  {
    id: "1",
    date: "2024-06-01",
    coffeeName: "エチオピア イルガチェフェ",
    beansAmount: 20,
    waterAmount: 300,
    grindSize: "中挽き",
    dripSteps: [
      { time: 30, waterAmount: 50, notes: "最初の蒸らし" },
      { time: 60, waterAmount: 100, notes: "2回目の注水" },
      { time: 90, waterAmount: 150, notes: "3回目の注水" },
    ],
    notes: "フルーティーな味わいで美味しかった！",
  },
]);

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
  <main class="page-container">
    <header class="page-header">
      <h1 class="page-title">マイコーヒーログ</h1>
      <button class="button button-secondary" @click="logout">
        ログアウト
      </button>
    </header>
    <li v-for="item in coffeeLogs" :key="item.id" class="log-list">
      <div class="page-card stack-md">
        <p>{{ item.date }} - {{ item.coffeeName }}</p>
        <p>豆の量: {{ item.beansAmount }}g</p>
        <p>水の量: {{ item.waterAmount }}ml</p>
        <p>挽き目: {{ item.grindSize }}</p>
        <div v-for="(step, index) in item.dripSteps" :key="index">
          <p>時間: {{ step.time }}秒</p>
          <p>注水量: {{ step.waterAmount }}ml</p>
          <p>備考: {{ step.notes }}</p>
        </div>
        <p>メモ: {{ item.notes }}</p>
      </div>
    </li>

    <!-- <div class="page-card stack-md">
        <p v-if="auth.currentUser" class="meta-text">
          UID: {{ auth.currentUser.uid }}
        </p>
        <div v-if="loading">読み込み中...</div>
        <template v-else>
          <label class="field">
            <span class="field-label">メモ</span>
            <textarea v-model="memo" rows="8" class="textarea" />
          </label>
          <div class="actions-row">
            <button class="button" @click="saveMemo">保存</button>
          </div>
        </template>
      </div> -->
  </main>
</template>
<style scoped>
.log-list {
  width: 1080px;
  height: 800px;
  gap: 16px;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
}
</style>
