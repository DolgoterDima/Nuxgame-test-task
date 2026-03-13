<template>
  <section class="auth-card">
    <div class="auth-card__header">description</div>

    <div class="auth-card__body">
      <p class="auth-card__label">description</p>
      <p class="auth-card__label">Bret | 1-770-736-8031 x56442</p>

      <input
        v-model="username"
        type="text"
        placeholder="Username"
        class="form-input"
        :class="{ 'form-input--error': error }"
        @input="usernameInputHandler"
      />

      <input
        v-model="phone"
        type="text"
        placeholder="Phone Number"
        class="form-input"
        :class="{ 'form-input--error': error }"
        @input="phoneInputHandler"
      />

      <p v-if="error" class="auth-card__error">{{ error }}</p>

      <button
        class="btn btn--primary auth-card__submit"
        :class="{ 'btn--disabled': !isFormValid }"
        :disabled="!isFormValid"
        @click="handleLogin"
      >
        Register
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

import { useUserStore } from '~/entities/user/model/store';
import { ROUTES } from '~/shared/config/routes';

const { start, finish } = useLoadingIndicator();

const LOGIN_ERROR_LABEL = 'login error';
const userStore = useUserStore();
const username = ref('');
const phone = ref('');
const error = ref('');

const isFormValid = computed(() => username.value.trim() && phone.value.trim());

function phoneInputHandler() {
  error.value = '';

  if (!phone.value) return;
  phone.value = phone.value.replace(/[^0-9\-x\s().]/g, '');
}

function usernameInputHandler() {
  error.value = '';

  if (!username.value) return;
  username.value = username.value.replace(/[^a-zA-Z._]/g, '');
}

async function handleLogin() {
  start();
  error.value = '';

  try {
    await userStore.login({
      userName: username.value,
      phoneNumber: phone.value,
    });
    await navigateTo(ROUTES.TODOS);
  } catch {
    error.value = LOGIN_ERROR_LABEL;
  } finally {
    finish();
  }
}
</script>

<style lang="scss" scoped>
.auth-card {
  width: 100%;
  max-width: 447px;
  background-color: $color-bg-gray;
  border-radius: $radius-main;
  overflow: hidden;

  &__header {
    background-color: $color-header-gray;
    padding: 15px;
    color: $color-text-main;
    text-align: center;
  }

  &__body {
    padding: 25px;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  &__label {
    color: $color-text-main;
  }
  &__error {
    color: $color-error;
  }
}
</style>
