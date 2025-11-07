<script setup>
import TimeTool from '@/components/services/TimeMock.vue';
import Weather from '@/components/services/Weather';
import { useAppStore } from '@/store/appStore';
import { computed } from 'vue';

const APP_STORE = useAppStore();

const position = computed(() => {
  return {
    top: APP_STORE.isLandscape ? '234px' : '160px',
    right: APP_STORE.isLandscape ? '850px' : '25px',
  };
});
</script>

<template>
  <div class="weather-time-container">
    <Weather style="margin-bottom: 32px" />
    <TimeTool style="margin-bottom: 32px" />
  </div>
</template>

<style lang="scss" scoped>
.weather-time-container {
  position: fixed;
  top: v-bind('position.top');
  right: v-bind('position.right');
}
</style>
