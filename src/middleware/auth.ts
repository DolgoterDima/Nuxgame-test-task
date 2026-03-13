import { ROUTES } from '@/shared/config/routes';

export default defineNuxtRouteMiddleware((to) => {
  const userId = useCookie('auth_user_id');

  const isAuth = !!userId.value;
  const isHomePage = to.path === ROUTES.HOME;
  const isTodoPage = to.path === ROUTES.TODOS;

  console.log('isAuth', isAuth);
  // Unauthorized user tries to access /todo
  if (!isAuth && isTodoPage) {
    return navigateTo(ROUTES.HOME);
  }

  // Authorized user tries to access /
  if (isAuth && isHomePage) {
    return navigateTo(ROUTES.TODOS);
  }
});
