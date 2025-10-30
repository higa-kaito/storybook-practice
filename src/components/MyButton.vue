<template>
  <button
    :class="['my-button', `my-button--${variant}`]"
    @click="handleClick"
    @mouseenter="handleMouseEnter"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

interface Props {
  label?: string;
  variant?: "primary" | "secondary" | "danger";
}

const props = withDefaults(defineProps<Props>(), {
  label: "ボタン",
  variant: "primary",
});

const emit = defineEmits<{
  click: [event: MouseEvent];
  hover: []; // ← 新しいイベントを追加
}>();

const handleClick = (event: MouseEvent) => {
  emit("click", event);
};

// 追加
const handleMouseEnter = () => {
  emit('hover')
}
</script>

<style scoped>
.my-button {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.2s;
}

.my-button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.my-button--primary {
  background-color: #3b82f6;
  color: white;
}

.my-button--secondary {
  background-color: #6b7280;
  color: white;
}

.my-button--danger {
  background-color: #ef4444;
  color: white;
}
</style>
