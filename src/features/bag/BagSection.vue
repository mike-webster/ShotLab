<script setup lang="ts">
import { computed } from 'vue';
import SectionCard from '@/ui/SectionCard.vue';
import { Club, CLUBS } from '@/domain/enums';

type Bag = Record<Club, number | null>;

const props = defineProps<{
  bag: Bag;
  active: boolean;
  completed: boolean;
}>();
const emit = defineEmits<{
  (e: 'update:bag', value: Bag): void;
  (e: 'next'): void;
  (e: 'reset'): void;
}>();

function setCarry(club: Club, raw: string) {
  const trimmed = raw.trim();
  const n = trimmed === '' ? null : Number(trimmed);
  emit('update:bag', { ...props.bag, [club]: Number.isFinite(n) ? n : null });
}

function onCarryInput(club: Club, e: Event) {
  const el = e.target instanceof HTMLInputElement ? e.target : null;
  if (!el) return;
  setCarry(club, el.value);
}
</script>

<template>
  <SectionCard
    title="Bag"
    :subtitle="completed ? '✓ Ready' : 'Enter carry distances. Required before shot input.'"
    :class="{ inactive: !active }"
  >
    <div v-if="active" class="grid">
      <label v-for="club in CLUBS" :key="club" class="row">
        <span class="club">{{ club }}</span>
        <input
          class="input"
          inputmode="numeric"
          pattern="[0-9]*"
          :value="bag[club] ?? ''"
          @input="onCarryInput(club, $event)"
          placeholder="yds"
        />
      </label>
      <div class="actions">
        <button
          class="btn next"
          :disabled="!completed"
          @click="emit('next')"
        >Next: Shot</button>
        <button
          class="btn reset"
          type="button"
          @click="emit('reset')"
        >Reset Bag</button>
      </div>

    </div>
    
    <div v-else class="inactive-msg">
      <span>Bag locked. Click "Back" on Shot to edit.</span>
    </div>
  </SectionCard>
</template>

<style scoped>
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px; border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; }
  .club { font-weight: 600; }
  .input { width: 88px; padding: 8px 10px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.08); background: transparent; color: inherit; text-align: right; }
  .btn.next { margin-top: 16px; }
  .inactive { opacity: 0.5; pointer-events: none; }
  .inactive-msg { padding: 16px 0; color: #888; text-align: center; }
</style>
