<template>
  <div class="input-field">
    <label v-if="label" :for="id" class="label">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>

    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="['input', { 'input--error': error, 'input--disabled': disabled }]"
      @input="handleInput"
      @blur="handleBlur"
      @focus="handleFocus"
    />

    <p v-if="error" class="error-message">{{ errorMessage }}</p>
    <p v-if="helperText && !error" class="helper-text">{{ helperText }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  modelValue?: string;
  label?: string;
  type?: "text" | "email" | "password" | "number";
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  error?: boolean;
  required?: boolean;
  disabled?: boolean;
  id?: string;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: "",
  type: "text",
  placeholder: "",
  helperText: "",
  errorMessage: "",
  error: false,
  required: false,
  disabled: false,
  id: () => `input-${Math.random().toString(36).substr(2, 9)}`,
});

const emit = defineEmits<{
  "update:modelValue": [value: string];
  blur: [];
  focus: [];
}>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
};

const handleBlur = () => {
  emit("blur");
};

const handleFocus = () => {
  emit("focus");
};
</script>

<style scoped>
.input-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  max-width: 400px;
}

.label {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.required {
  color: #ef4444;
  margin-left: 2px;
}

.input {
  padding: 0.75rem;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  transition: all 0.2s;
  outline: none;
}

.input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input--error {
  border-color: #ef4444;
}

.input--error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input--disabled {
  background-color: #f3f4f6;
  cursor: not-allowed;
  opacity: 0.6;
}

.error-message {
  font-size: 14px;
  color: #ef4444;
  margin: 0;
}

.helper-text {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}
</style>
