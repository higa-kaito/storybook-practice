<template>
  <form class="login-form" @submit.prevent="handleSubmit">
    <h2 class="title">ログイン</h2>

    <InputField
      v-model="formData.email"
      label="メールアドレス"
      type="email"
      placeholder="example@email.com"
      :required="true"
      :error="!!errors.email"
      :error-message="errors.email"
      @blur="validateEmail"
    />

    <InputField
      v-model="formData.password"
      label="パスワード"
      type="password"
      placeholder="8文字以上"
      :required="true"
      :error="!!errors.password"
      :error-message="errors.password"
      @blur="validatePassword"
    />

    <div class="remember-me">
      <input
        id="remember"
        v-model="formData.rememberMe"
        type="checkbox"
        class="checkbox"
      />
      <label for="remember" class="checkbox-label">
        ログイン状態を保持する
      </label>
    </div>

    <button
      type="submit"
      class="submit-button"
      :disabled="isSubmitting || !isValid"
    >
      {{ isSubmitting ? "ログイン中..." : "ログイン" }}
    </button>

    <div v-if="submitError" class="submit-error">
      {{ submitError }}
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from "vue";
import InputField from "./InputField.vue";

interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface Errors {
  email: string;
  password: string;
}

const emit = defineEmits<{
  submit: [data: FormData];
}>();

const formData = reactive<FormData>({
  email: "",
  password: "",
  rememberMe: false,
});

const errors = reactive<Errors>({
  email: "",
  password: "",
});

const isSubmitting = ref(false);
const submitError = ref("");

// バリデーション
const validateEmail = () => {
  if (!formData.email) {
    errors.email = "メールアドレスは必須です";
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    errors.email = "正しいメールアドレス形式で入力してください";
    return false;
  }

  errors.email = "";
  return true;
};

const validatePassword = () => {
  if (!formData.password) {
    errors.password = "パスワードは必須です";
    return false;
  }

  if (formData.password.length < 8) {
    errors.password = "パスワードは8文字以上で入力してください";
    return false;
  }

  errors.password = "";
  return true;
};

const isValid = computed(() => {
  return (
    formData.email && formData.password && !errors.email && !errors.password
  );
});

const handleSubmit = async () => {
  // すべてのフィールドをバリデーション
  const emailValid = validateEmail();
  const passwordValid = validatePassword();

  if (!emailValid || !passwordValid) {
    return;
  }

  isSubmitting.value = true;
  submitError.value = "";

  try {
    // 実際のAPIコールをシミュレート
    await new Promise((resolve) => setTimeout(resolve, 1000));

    emit("submit", { ...formData });
  } catch (error) {
    submitError.value = "ログインに失敗しました。もう一度お試しください。";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 400px;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.title {
  margin: 0 0 1rem 0;
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  text-align: center;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.checkbox-label {
  font-size: 14px;
  color: #374151;
  cursor: pointer;
  user-select: none;
}

.submit-button {
  padding: 0.875rem;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background-color: #3b82f6;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-button:hover:not(:disabled) {
  background-color: #2563eb;
  transform: translateY(-1px);
}

.submit-button:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
  transform: none;
}

.submit-error {
  padding: 0.75rem;
  background-color: #fee2e2;
  border: 1px solid #ef4444;
  border-radius: 6px;
  color: #dc2626;
  font-size: 14px;
  text-align: center;
}
</style>
