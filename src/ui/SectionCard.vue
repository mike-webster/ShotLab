<script setup lang="ts">
type Props = {
  title: string;
  subtitle?: string;
  rightText?: string; // optional text for a right-side button
  rightDisabled?: boolean;
  disabled?: boolean; // dims + blocks interaction inside
};

const props = withDefaults(defineProps<Props>(), {
  subtitle: undefined,
  rightText: undefined,
  rightDisabled: false,
  disabled: false,
});

const emit = defineEmits<{
  (e: 'right'): void;
}>();
</script>

<template>
  <section class="card" :class="{ disabled: props.disabled }">
    <header class="header">
      <div class="headText">
        <h2 class="title">{{ props.title }}</h2>
        <p v-if="props.subtitle" class="sub">{{ props.subtitle }}</p>
      </div>

      <button
        v-if="props.rightText"
        class="btn"
        type="button"
        :disabled="props.rightDisabled"
        @click="emit('right')"
      >
        {{ props.rightText }}
      </button>
    </header>

    <div class="body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.card {
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 12px;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-color: #888 #222;
}
.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.title {
  margin: 0;
  font-size: 18px;
}
.sub {
  margin: 4px 0 0;
  opacity: 0.7;
  font-size: 13px;
}
.body {
  margin-top: 12px;
}
.btn {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: transparent;
  color: inherit;
  border-radius: 10px;
  padding: 8px 10px;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.5;
  cursor: default;
}
.disabled {
  opacity: 0.5;
  pointer-events: none;
}
</style>
