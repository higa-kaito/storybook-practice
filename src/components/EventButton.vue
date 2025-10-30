<template>
  <button
    @click="$emit('click', $event)"
    @mouseenter="$emit('hover')"
    @focus="$emit('focus')"
    @blur="$emit('blur')"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
interface Props {
  label?: string
}

defineProps<Props>()

defineEmits<{
  click: [event: MouseEvent]
  hover: []
  focus: []
  blur: []
}>()
</script>

<style scoped>
button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}
</style>