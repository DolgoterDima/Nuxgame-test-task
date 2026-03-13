<template>
  <div class="todos-page container">
    <section>
      <h2>Create new todo</h2>
      <div class="create-todo-form">
        <input
          v-model="newTodoTitle"
          type="text"
          placeholder="Title"
          class="create-todo-form__title-input form-input"
        />
        <button class="create-todo-form__btn btn btn--primary" @click="handleAddTodo">Add</button>
      </div>
    </section>

    <section class="filters-panel card">
      <div class="filters-grid">
        <input
          v-model="todoStore.searchQuery"
          type="text"
          placeholder="Search by title..."
          class="form-input"
        />

        <select v-model="todoStore.filterStatus" class="form-select">
          <option v-for="(val, key) in TodoStatus" :key="key" :value="val">
            {{ val }}
          </option>
        </select>

        <select v-model="todoStore.filterUserId" class="form-select">
          <option :value="USER_FILTER.ALL">All Users</option>
          <option v-for="id in userIds" :key="id" :value="id">User ID: {{ id }}</option>
        </select>
      </div>
    </section>

    <div class="todos-grid">
      <template v-if="pending">
        <TodoSkeleton v-for="n in 8" :key="n" />
      </template>

      <template v-else>
        <TodoCard
          v-for="todo in todoStore.filteredTodos"
          :key="todo.id"
          :todo="todo"
          :is-favorite="todoStore.favorites.includes(todo.id)"
          @toggle-favorite="todoStore.toggleFavorite"
          @toggle-complete="todoStore.toggleComplete"
        />

        <div v-if="todoStore.filteredTodos.length === 0" class="no-results">
          No tasks found matching your filters.
        </div>
      </template>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useUserStore } from '@/entities/user/model/store';

definePageMeta({ middleware: 'auth' });

import { useTodoStore } from '@/entities/todos/model/store';
import { TodoStatus } from '@/entities/todos/model/constants';
import { USER_FILTER } from '@/entities/user/model/constants';
import TodoCard from '@/entities/todos/ui/TodoCard.vue';
import TodoSkeleton from '@/entities/todos/ui/TodoSkeleton.vue';

const ASYNC_DATA_KEY = 'todos';
const userStore = useUserStore();
const todoStore = useTodoStore();

const { pending } = await useAsyncData(ASYNC_DATA_KEY, async () => {
  await todoStore.fetchTodos();
  todoStore.initFavorites();
});

const newTodoTitle = ref('');
const newTodoUserId = ref<number | null>(null);

const userIds = computed(() => {
  const ids = todoStore.todos.map((t) => t.userId);
  return [...new Set(ids)].sort((a, b) => a - b);
});

async function handleAddTodo() {
  if (!newTodoTitle.value) return;

  const success = await todoStore.addTodo({
    title: newTodoTitle.value,
    userId: userStore.currentUser!.id,
  });

  if (success) {
    newTodoTitle.value = '';
    newTodoUserId.value = null;
  }
}
</script>

<style lang="scss" scoped>
.create-todo-form {
  margin: 20px 0 40px;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  gap: 15px;
  @include md {
    flex-direction: row;
  }

  &__title-input {
    flex: 1;
  }
}

.filters-grid {
  margin-bottom: 30px;
  display: grid;
  grid-template-columns: 1fr 200px 200px;
  gap: 20px;
}

.todos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px 50px;
}

.no-results {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px;
  color: $color-black;
  opacity: 0.5;
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .create-todo-form,
  .filters-grid {
    grid-template-columns: 1fr;
  }
}
</style>
