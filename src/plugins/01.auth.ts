import { useUserStore } from '~/entities/user/model/store';

export default defineNuxtPlugin(async () => {
  const userStore = useUserStore();
  const userId = useCookie('auth_user_id');

  if (userId.value && !userStore.currentUser) {
    await userStore.fetchUserById();
  }
});
