<template>
  <div
    :style="{
      backgroundColor,
      color: textColor,
      padding: '2em',
      borderRadius: '8px',
    }"
  >
    {{ text }}
  </div>
</template>

<script setup lang="ts">
interface Props {
  backgroundColor?: string;
  textColor?: string;
  text?: string;
}

const props = withDefaults(defineProps<Props>(), {
  backgroundColor: "#3b82f6",
  textColor: "#ffffff",
  text: "Sample Text",
});
</script>
