<template>
  <div class="user-card">
    <img :src="user.avatar" :alt="user.name" class="avatar" />
    <div class="info">
      <h3 class="name">{{ user.name }}</h3>
      <p class="email">{{ user.email }}</p>
      <p class="bio">{{ user.bio }}</p>
      <div class="stats">
        <div class="stat">
          <span class="label">投稿</span>
          <span class="value">{{ user.posts }}</span>
        </div>
        <div class="stat">
          <span class="label">フォロワー</span>
          <span class="value">{{ user.followers }}</span>
        </div>
        <div class="stat">
          <span class="label">フォロー中</span>
          <span class="value">{{ user.following }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  posts: number;
  followers: number;
  following: number;
}

interface Props {
  user: User;
}

defineProps<Props>();
</script>

<style scoped>
.user-card {
  display: flex;
  gap: 1.5rem;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 600px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.name {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #111827;
}

.email {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}

.bio {
  margin: 0;
  font-size: 16px;
  color: #374151;
  line-height: 1.5;
}

.stats {
  display: flex;
  gap: 2rem;
  margin-top: 0.5rem;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.label {
  font-size: 12px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.value {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
}
</style>
