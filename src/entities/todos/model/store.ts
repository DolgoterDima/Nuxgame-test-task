import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { TodoStatus, type TodoStatusType, type Todo } from './constants';
import { USER_FILTER, type UserFilterType } from '@/entities/user/model/constants';

const getDefaultState = () => ({
  todos: [] as Todo[],
  filterStatus: TodoStatus.ALL as TodoStatusType,
  filterUserId: USER_FILTER.ALL as UserFilterType | number,
  searchQuery: '',
});

export const useTodoStore = defineStore('todo', () => {
  const config = useRuntimeConfig();
  const TODOS_URL = `${config.public.apiBase}/todos`;
  const FAVORITES_KEY = 'favorites';

  // --- State ---
  const todos = ref<Todo[]>([]);
  const favorites = ref<number[]>([]);
  const isLoading = ref(false);

  const filterStatus = ref<TodoStatusType>(TodoStatus.ALL);
  const filterUserId = ref<UserFilterType | number>(USER_FILTER.ALL);
  const searchQuery = ref('');

  // --- Actions ---
  async function fetchTodos() {
    isLoading.value = true;
    try {
      const data = await $fetch<Todo[]>(`${TODOS_URL}`);
      todos.value = data || [];
    } catch (e) {
      console.error('Fetch error:', e);
      todos.value = [];
    } finally {
      isLoading.value = false;
    }
  }

  async function addTodo(payload: { userId: number; title: string }) {
    try {
      const res = await $fetch<Todo>(`${TODOS_URL}`, {
        method: 'POST',
        body: { ...payload, completed: false },
      });

      todos.value.unshift(res);
      return true;
    } catch (e) {
      return false;
    }
  }

  function initFavorites() {
    if (import.meta.server) return;
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (saved) favorites.value = JSON.parse(saved);
  }

  function toggleFavorite(id: number) {
    const index = favorites.value.indexOf(id);
    if (index > -1) {
      favorites.value.splice(index, 1);
    } else {
      favorites.value.push(id);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.value));
  }
  function toggleComplete(id: number) {
    const todo = todos.value.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }

  const filteredTodos = computed(() => {
    return todos.value.filter((todo) => {
      // 1. Filter by status
      let matchesStatus = true;
      if (filterStatus.value === TodoStatus.COMPLETED) {
        matchesStatus = todo.completed;
      } else if (filterStatus.value === TodoStatus.UNCOMPLETED) {
        matchesStatus = !todo.completed;
      } else if (filterStatus.value === TodoStatus.FAVORITES) {
        matchesStatus = favorites.value.includes(todo.id);
      }

      // 2. Filter by User ID
      const matchesUser =
        filterUserId.value === USER_FILTER.ALL || todo.userId === Number(filterUserId.value);

      // 3. Search by title
      const matchesSearch = todo.title.toLowerCase().includes(searchQuery.value.toLowerCase());

      return matchesStatus && matchesUser && matchesSearch;
    });
  });

  return {
    todos,
    favorites,
    isLoading,
    filterStatus,
    filterUserId,
    searchQuery,
    filteredTodos,
    fetchTodos,
    addTodo,
    toggleFavorite,
    toggleComplete,
    initFavorites,
  };
});
