<script setup lang="ts">
  import SectionCard from '@/ui/SectionCard.vue';
  import {
    WindDirection, WIND_DIRECTIONS,
    Lie, LIES,
    Slope, SLOPES,
    FeetPosition, FEET_POSITIONS,
  } from '@/domain/enums';

  type ShotInput = {
    distanceYds: number | null;
    elevationFt: number | null;
    windMph: number | null;
    windDir: WindDirection | null;
    lie: Lie | null;
    slope: Slope | null;
    feet: FeetPosition | null;
  };

  const props = defineProps<{
    shot: ShotInput;
    active: boolean;
    disabled: boolean;
    completed: boolean;
  }>();
  
  const emit = defineEmits<{
    (e: 'update:shot', value: ShotInput): void;
    (e: 'next'): void;
    (e: 'back'): void;
  }>();

  function patch(p: Partial<ShotInput>) {
    emit('update:shot', { ...props.shot, ...p });
  }
  function readInputValue(e: Event): string {
    return e.target instanceof HTMLInputElement ? e.target.value : '';
  }
  function readSelectValue(e: Event): string {
    return e.target instanceof HTMLSelectElement ? e.target.value : '';
  }
  function onDistance(e: Event) {
    const v = readInputValue(e).trim();
    const n = v === '' ? null : Number(v);
    patch({ distanceYds: Number.isFinite(n) ? n : null });
  }
  function onElevation(e: Event) {
    const v = readInputValue(e).trim();
    const n = v === '' ? null : Number(v);
    patch({ elevationFt: Number.isFinite(n) ? n : null });
  }
  function onWindMph(e: Event) {
    const v = readInputValue(e).trim();
    const n = v === '' ? null : Number(v);
    patch({ windMph: Number.isFinite(n) ? n : null });
  }
  function onWindDir(e: Event) {
    const v = readSelectValue(e);
    patch({ windDir: (v === '' ? null : (v as WindDirection)) });
  }
  function onLie(e: Event) {
    const v = readSelectValue(e);
    patch({ lie: (v === '' ? null : (v as Lie)) });
  }
  function onSlope(e: Event) {
    const v = readSelectValue(e);
    patch({ slope: (v === '' ? null : (v as Slope)) });
  }
  function onFeet(e: Event) {
    const v = readSelectValue(e);
    patch({ feet: (v === '' ? null : (v as FeetPosition)) });
  }
</script>

<template>
  <SectionCard
    title="Shot"
    :subtitle="disabled ? 'Fill out your bag first.' : undefined"
    :class="{ inactive: !active }"
  >
    <div v-if="active" class="grid">
      <!-- all input fields, same as before -->
      <label class="row">
        <span>Distance</span>
        <input class="input" inputmode="numeric" pattern="[0-9]*"
          :value="shot.distanceYds ?? ''" @input="onDistance" placeholder="yds"/>
      </label>
      <label class="row">
        <span>Elevation</span>
        <input class="input" inputmode="numeric"
          :value="shot.elevationFt ?? ''" @input="onElevation" placeholder="+/- ft"/>
      </label>
      <label class="row">
        <span>Wind</span>
        <input class="input" inputmode="numeric" pattern="[0-9]*"
          :value="shot.windMph ?? ''" @input="onWindMph" placeholder="mph"/>
      </label>
      <label class="row">
        <span>Wind dir</span>
        <select class="select" :value="shot.windDir ?? ''" @change="onWindDir">
          <option value="">Select</option>
          <option v-for="d in WIND_DIRECTIONS" :key="d" :value="d">
            {{ d === 'helping' ? 'Helping' : d === 'into' ? 'Into' : d === 'crossLtoR' ? 'Cross L→R' : 'Cross R→L' }}
          </option>
        </select>
      </label>
      <label class="row">
        <span>Lie</span>
        <select class="select" :value="shot.lie ?? ''" @change="onLie">
          <option value="">Select</option>
          <option v-for="l in LIES" :key="l" :value="l">
            {{ l.charAt(0).toUpperCase() + l.slice(1) }}
          </option>
        </select>
      </label>
      <label class="row">
        <span>Slope</span>
        <select class="select" :value="shot.slope ?? ''" @change="onSlope">
          <option value="">Select</option>
          <option v-for="s in SLOPES" :key="s" :value="s">
            {{ s.charAt(0).toUpperCase() + s.slice(1) }}
          </option>
        </select>
      </label>
      <label class="row">
        <span>Feet</span>
        <select class="select" :value="shot.feet ?? ''" @change="onFeet">
          <option value="">Select</option>
          <option v-for="f in FEET_POSITIONS" :key="f" :value="f">
            {{ f.charAt(0).toUpperCase() + f.slice(1) }}
          </option>
        </select>
      </label>
      <div class="actions">
        <button class="btn" @click="emit('back')">Back</button>
        <button class="btn next" :disabled="!completed" @click="emit('next')">Next: Options</button>
      </div>
    </div>
    <div v-else class="inactive-msg">
      <span>Shot locked. Click "Back" on Options to edit.</span>
    </div>
  </SectionCard>
</template>

<style scoped>
  .grid { display: grid; gap: 10px; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px; border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; }
  .input, .select { width: 160px; padding: 8px 10px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.08); background: transparent; color: inherit; text-align: right; }
  .select { text-align: left; }
  .actions { display: flex; gap: 16px; margin-top: 16px; }
  .btn.next { }
  .inactive { opacity: 0.5; pointer-events: none; }
  .inactive-msg { padding: 16px 0; color: #888; text-align: center; }
</style>
