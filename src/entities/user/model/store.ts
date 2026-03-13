import { defineStore } from 'pinia';
import { ref } from 'vue';

import type { LoginPayload } from '@/entities/user/model/types';
import type { User } from '@/entities/user/model/constants';
import { ROUTES } from '@/shared/config/routes';

const USER_COOKIE_NAME = 'auth_user_id';
const ERROR_INVALID_CREDENTIALS = 'Invalid credentials';

export const useUserStore = defineStore('user', () => {
  const userIdCookie = useCookie<number | null>(USER_COOKIE_NAME, { maxAge: 60 * 60 * 24 * 7 });
  const config = useRuntimeConfig();
  const USERS_URL = `${config.public.apiBase}/users`;

  const currentUser = ref<User | null>(null);
  const users = ref<User[]>([]);
  const isLoading = ref(false);

  async function fetchUsers() {
    isLoading.value = true;
    try {
      const res = await fetch(USERS_URL, { method: 'HEAD' });
      if (!res.ok) return;

      const data = await $fetch<User[]>(USERS_URL);
      users.value = data || [];
    } catch (e) {
      console.error('Failed to fetch users', e);
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchUserById() {
    if (userIdCookie.value && !currentUser.value) {
      isLoading.value = true;

      try {
        const data = await $fetch<User>(`${USERS_URL}/${userIdCookie.value}`);

        if (data) {
          currentUser.value = data;
        }
      } catch (e) {
        console.error('Failed to restore session:', e);

        await logout();
      } finally {
        isLoading.value = false;
      }
    }
  }

  async function login(payload: LoginPayload) {
    const { userName, phoneNumber } = payload;
    const data = await $fetch<User[]>(USERS_URL, {
      query: { username: userName },
    });

    const user = data.find((u) => u.phone === phoneNumber);
    if (!user) throw new Error(ERROR_INVALID_CREDENTIALS);

    userIdCookie.value = user.id;
    currentUser.value = user;
  }

  async function logout() {
    userIdCookie.value = null;
    currentUser.value = null;
    await navigateTo({ name: ROUTES.HOME });
  }

  return {
    currentUser,
    users,
    isLoading,
    fetchUsers,
    fetchUserById,
    login,
    logout,
  };
});
