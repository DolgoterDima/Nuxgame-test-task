<template>
  <article class="todo-card" @click="toggleComplete">
    <div class="todo-card__checkbox" :class="{ 'todo-card__checkbox--completed': todo.completed }">
      <span v-if="todo.completed">✓</span>
    </div>

    <p class="todo-card__title" :class="{ 'todo-card__title--completed': todo.completed }">
      {{ todo.title }}
    </p>

    <button
      class="todo-card__star"
      :class="{ 'todo-card__star--active': isFavorite }"
      @click.stop="toggleFavorite"
    >
      ★
    </button>
  </article>
</template>

<script setup lang="ts">
import type { Todo } from '@/entities/todos/model/constants';

interface Props {
  todo: Todo;
  isFavorite: boolean;
}

const { todo, isFavorite } = defineProps<Props>();
const emit = defineEmits(['toggle-favorite', 'toggle-complete']);

function toggleComplete() {
  emit('toggle-complete', todo.id);
}
function toggleFavorite() {
  emit('toggle-favorite', todo.id);
}
</script>

<style lang="scss" scoped>
.todo-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba($color-input-border, 0.4);
  cursor: pointer;

  &:hover {
    background-color: rgba($color-input-border, 0.05);
  }

  &__checkbox {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid $color-input-border;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: white;
    transition: all 0.2s;

    &--completed {
      background-color: $color-success;
      border-color: $color-success;
    }
  }

  &__title {
    flex-grow: 1;
    font-size: 15px;
    color: $color-text-main;
    transition: all 0.2s;

    &--completed {
      text-decoration: line-through;
      color: rgba($color-text-main, 0.4);
    }
  }

  &__star {
    flex-shrink: 0;
    background: none;
    border: none;
    font-size: 30px;
    cursor: pointer;
    color: rgba($color-input-border, 0.5);
    transition: color 0.2s;
    padding: 0;

    &--active {
      color: $color-star-active;
    }
  }
}
</style>
