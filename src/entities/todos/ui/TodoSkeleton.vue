<template>
  <article class="todo-card">
    <div class="todo-card__checkbox skeleton"></div>
    <p class="todo-card__title skeleton"></p>
    <div class="todo-card__star skeleton"></div>
  </article>
</template>

<style lang="scss" scoped>
.todo-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba($color-input-border, 0.4);
}

.skeleton {
  background: linear-gradient(
    90deg,
    rgba($color-input-border, 0.15) 25%,
    rgba($color-input-border, 0.3) 50%,
    rgba($color-input-border, 0.15) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

.todo-card__checkbox {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.todo-card__title {
  flex-grow: 1;
  height: 15px;
  width: 60%;
}

.todo-card__star {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 4px;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
