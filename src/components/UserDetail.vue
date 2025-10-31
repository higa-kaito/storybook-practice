<template>
  <div class="user-detail">
    <button @click="goBack" class="back-button">← 戻る</button>

    <h2>ユーザー詳細</h2>

    <div v-if="userId" class="content">
      <p>
        ユーザーID: <strong>{{ userId }}</strong>
      </p>
      <p>
        現在のパス: <code>{{ currentPath }}</code>
      </p>

      <div class="actions">
        <button @click="goToEdit" class="button">編集ページへ</button>
        <button @click="goToUsers" class="button secondary">一覧へ戻る</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const userId = computed(() => route.params.id);
const currentPath = computed(() => route.path);

const goBack = () => {
  router.back();
};

const goToEdit = () => {
  router.push(`/users/${userId.value}/edit`);
};

const goToUsers = () => {
  router.push("/users");
};
</script>

<style scoped>
.user-detail {
  padding: 2rem;
  max-width: 600px;
}

.back-button {
  margin-bottom: 1rem;
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.back-button:hover {
  background: #e5e7eb;
}

h2 {
  margin-bottom: 1.5rem;
  color: #111827;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

code {
  background: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 3px;
  font-family: monospace;
}

.actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.button {
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
}

.button:hover {
  background: #2563eb;
}

.button.secondary {
  background: #6b7280;
}

.button.secondary:hover {
  background: #4b5563;
}
</style>
