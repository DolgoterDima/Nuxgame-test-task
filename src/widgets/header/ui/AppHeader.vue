<template>
  <header class="header">
    <div class="container header__container">
      <div class="header__logo">NuxGame</div>
      <div v-if="userStore.currentUser" class="header__user text">
        {{ userStore.currentUser.name }}
        <button class="btn btn--primary auth-card__submit" @click="logout">Logout</button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useUserStore } from '~/entities/user/model/store';
import { ROUTES } from '~/shared/config/routes';

const userStore = useUserStore();

async function logout() {
  userStore.logout();
  await navigateTo(ROUTES.HOME);
}
</script>

<style scoped lang="scss">
.header {
  background-color: $color-header-gray;
  padding: 15px 0;
  &__container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
