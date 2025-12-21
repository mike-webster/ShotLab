<script setup lang="ts">
  import { computed, reactive, ref, watch, watchEffect } from 'vue';
  import BagSection from '@/features/bag/BagSection.vue';
  import ShotSection from '@/features/shot/ShotSection.vue';
  import OptionsSection from '@/features/options/OptionsSection.vue';
  import {
    Club, CLUBS,
    ShotType, SHOT_TYPES,
    Lie, LIES,
    WindDirection, WIND_DIRECTIONS,
    Slope, SLOPES,
    FeetPosition, FEET_POSITIONS,
  } from '@/domain/enums';

  type Bag = Record<Club, number | null>;
  type ShotInput = {
    distanceYds: number | null;
    elevationFt: number | null;
    windMph: number | null;
    windDir: WindDirection | null;
    lie: Lie | null;
    slope: Slope | null;
    feet: FeetPosition | null;
  };
  type ShotOption = {
    shotType: ShotType;
    club: Club;
  };

  const savedBag = localStorage.getItem('user-bag');
  const bag = ref<Bag>(
    savedBag
      ? JSON.parse(savedBag)
      : Object.fromEntries(CLUBS.map(club => [club, null])) as Bag
  );

  const shot = ref<ShotInput>({
    distanceYds: null,
    elevationFt: null,
    windMph: null,
    windDir: null,
    lie: null,
    slope: null,
    feet: null,
  });
  const options = ref<ShotOption[]>([]);

  const step = ref<'bag' | 'shot' | 'options'>('bag');

  const bagValid = computed(() =>
    Object.values(bag.value).some((v) => typeof v === 'number' && v > 0)
  );
  const shotValid = computed(() =>
    typeof shot.value.distanceYds === 'number' && shot.value.distanceYds > 0 &&
    shot.value.windDir !== null &&
    shot.value.lie !== null &&
    shot.value.slope !== null &&
    shot.value.feet !== null &&
    typeof shot.value.windMph === 'number' && shot.value.windMph >= 0 &&
    typeof shot.value.elevationFt === 'number'
  );

  function nextFromBag() {
    if (bagValid.value) step.value = 'shot';
  }
  function backToBag() {
    step.value = 'bag';
  }
  function nextFromShot() {
    if (shotValid.value) step.value = 'options';
  }
  function backToShot() {
    step.value = 'shot';
  }

  function resetBag() {
    bag.value = Object.fromEntries(CLUBS.map(club => [club, null])) as Bag;
    localStorage.removeItem('user-bag');
  }


  // Dummy logic for shot options:
  watch([bagValid, shotValid], () => {
    if (!bagValid.value || !shotValid.value) {
      options.value = [];
      return;
    }
    options.value = [
      { shotType: SHOT_TYPES[0], club: '7i' }, // stock
      { shotType: SHOT_TYPES[1], club: '6i' }, // club up smooth
      { shotType: SHOT_TYPES[2], club: '6i' }, // flighted
    ];
  });

  watchEffect(() => {
    const vals = Object.values(bag.value);
    if (vals.some(v => typeof v === 'number' && v > 0)) {
      localStorage.setItem('user-bag', JSON.stringify(bag.value));
    }
  });


</script>

<template>
  <main class="page">
    <BagSection
      v-model:bag="bag"
      :active="step === 'bag'"
      :completed="bagValid"
      @next="nextFromBag"
      @reset="resetBag"
    />

    <ShotSection
      v-model:shot="shot"
      :active="step === 'shot'"
      :disabled="step !== 'shot'"
      :completed="shotValid"
      @next="nextFromShot"
      @back="backToBag"
    />

    <OptionsSection
      :options="options"
      :active="step === 'options'"
      @back="backToShot"
    />
  </main>
</template>

<style scoped>
  .page {
    max-width: 720px;
    margin: 0 auto;
    padding: 12px;
    display: grid;
    gap: 12px;
  }
</style>
