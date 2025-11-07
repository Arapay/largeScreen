<template>
  <div
    class="page-container"
    :style="isLandscape ? { padding: `0 ${slotGap}px` } : { padding: `0 ${59 - slotGap / 2}px` }"
  >
    <div
      v-for="(slotItem, index) in slotNames"
      :key="`${slotItem}-${index}`"
      class="col"
      :style="style(slotFlex[index])"
    >
      <slot :name="slotItem" />
    </div>
    <div class="placeholder">
      <slot />
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();
const props = defineProps({
  slotNames: {
    type: Array,
    default: () => ['left', 'middle', 'right'],
  },
  slotFlex: {
    type: Array,
    default: () => [1, 1, 1],
  },
  slotGap: {
    type: Number,
    default: 48,
  },
});

const colStyle = computed(() => {
  const style = {
    flex: 1,
    width: 0,
  };
  if (isLandscape.value) {
    style.flex = 'initial';
    style.width = '752px';
  }
  return style;
});

function style(flex) {
  const style = Object.assign(colStyle.value, {
    flex: flex,
    margin: `0 ${props.slotGap / 2}px`,
  });
  if (isLandscape.value) {
    return Object.assign(style, {
      flex: 'initial',
      margin: 0,
    });
  } else {
    return style;
  }
}
</script>
<style lang="scss" scoped>
.page-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  .col {
    position: relative;
    flex: 1;
    width: 0;
  }
  .placeholder {
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
  }
}
</style>
