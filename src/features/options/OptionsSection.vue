<script setup lang="ts">
  import SectionCard from '@/ui/SectionCard.vue';
  import { ShotType, Club, CLUB_LABELS } from '@/domain/enums';

  type ShotOption = {
    shotType: ShotType;
    club: Club;
    // add more later: setup, metricZones, etc.
  };

  const props = defineProps<{
    options: ShotOption[];
    active: boolean;
  }>();
  const emit = defineEmits<{ (e: 'back'): void }>();

  function clubLabel(club: Club): string {
    return CLUB_LABELS[club] ?? club;
  }
</script>

<template>
  <SectionCard
    title="Shot Options"
    :subtitle="options.length ? undefined : 'Fill out Bag + Shot to see options.'"
    :class="{ inactive: !active }"
  >
    <div v-if="active">
      <div v-if="!options.length" class="empty">
        No options yet.
      </div>

      <div v-else class="carousel" role="region" aria-label="Shot options">
        <article v-for="(opt, idx) in options" :key="idx" class="option">
          <div class="optionHeader">
            <div class="shotType">{{ opt.shotType }}</div>
            <div class="club">{{ opt.club }}</div>
          </div>
          <div class="meta">
            <div>
              <div v-for="option in options" :key="option.shotType + option.club">
                <div v-if="opt.shotType === option.shotType && opt.club === option.club">
                  <div v-if="option.setup">
                    <div v-if="option.setup.ballPosition">Ball: {{ option.setup.ballPosition }}</div>
                    <div v-if="option.setup.stanceWidth">Stance: {{ option.setup.stanceWidth }}</div>
                    <div v-if="option.setup.handleLean">Shaft Lean: {{  option.setup.handleLean }}</div>
                    <div v-if="option.setup.weightDistribution">Weight Distro: {{ option.setup.weightDistribution }}</div>
                    <div v-if="option.setup.faceAngle">Face Angle: {{ option.setup.faceAngle }}</div>
                    <div v-if="option.setup.notes">Notes: {{ option.setup.notes }}</div>
                  </div>
                </div>
                <!-- <span>{{ option.shotType }} — {{ clubLabel(option.club) }}</span> -->
                
              </div>
            </div>
            <div class="pill">Zones: TBD</div>
          </div>
        </article>
      </div>

      <div v-if="options.length" class="dots" aria-hidden="true">
        <span v-for="(_, i) in options" :key="i" class="dot" />
      </div>
      <div class="actions">
        <button class="btn" @click="emit('back')">Back</button>
      </div>
    </div>
    <div v-else class="inactive-msg">
      <span>Options locked. Click "Back" to edit previous steps.</span>
    </div>
  </SectionCard>
</template>

<style scoped>
  .empty { opacity: 0.7; padding: 8px 2px; }
  .carousel { margin-top: 10px; display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; padding-bottom: 6px; }
  .option { flex: 0 0 85%; scroll-snap-align: start; border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 12px; max-width:  250px; }
  .optionHeader { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
  .shotType { font-weight: 700; }
  .club { font-weight: 700; opacity: 0.9; }
  .meta { margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap; }
  .pill { border: 1px solid rgba(255,255,255,0.10); border-radius: 999px; padding: 6px 10px; font-size: 12px; opacity: 0.85; }
  .dots { margin-top: 10px; display: flex; gap: 6px; justify-content: center; opacity: 0.45; }
  .dot { width: 6px; height: 6px; border-radius: 999px; background: currentColor; color: green; }
  .actions { margin-top: 16px; display: flex; justify-content: flex-end; }
  .inactive { opacity: 0.5; pointer-events: none; }
  .inactive-msg { padding: 16px 0; color: #888; text-align: center; }
</style>
