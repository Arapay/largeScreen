<script setup>
import { useAppStore } from '@/store/appStore';
import { computed, ref, onMounted } from 'vue';
const props = defineProps({
  fullWidth: {
    type: Boolean,
    default: false,
  },
  fullHeight: {
    type: Boolean,
    default: false,
  },
  noShade: {
    type: Boolean,
    default: false,
  },
});

const APP_STORE = useAppStore();

const style = computed(() => {
  const style = {
    transform: `scale(${APP_STORE.scale}) translate(-50%, -50%)`,
    WebkitTransform: `scale(${APP_STORE.scale}) translate(-50%, -50%)`,
    width: props.fullWidth
      ? `${APP_STORE.screenSize.width / APP_STORE.scale}px`
      : `${APP_STORE.statedScreenSize.width}px`,
    height: props.fullHeight
      ? `${APP_STORE.screenSize.height / APP_STORE.scale}px`
      : `${APP_STORE.statedScreenSize.height}px`,
  };
  if (props.noShade) {
    style['backgroundImage'] = 'none';
  }
  return style;
});

const show = ref(false);
onMounted(() => {
  show.value = true;
});
</script>

<template>
  <div id="scaleBox" class="scale-box" :style="style">
    <slot v-if="show" />
  </div>
</template>

<style lang="scss" scoped>
.scale-box {
  transform-origin: 0 0;
  position: absolute;
  left: 50%;
  top: 50%;
  transition: 0.3s;
  pointer-events: none;
  background-image: url('@/assets/project/landscape/bg.png');
  background-size: 100% 100%;
  // background: url('@/assets/images/bg_line.png') no-repeat;
  // background-size: cover;
}
</style>
