<template>
  <div class="module-box" :style="style">
    <div v-show="!noTitle" class="module-title">
      <i v-show="!isLandscape" class="title-bg" />
      <span>{{ title }}</span>
    </div>
    <div class="module-content" :style="{ height: 'calc(100% - 68px)' }">
      <slot />
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue';
import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();

const props = defineProps({
  width: {
    type: String,
    default: '100%',
  },
  height: {
    type: String,
    default: 'auto',
  },
  title: {
    type: String,
    default: '',
  },
  noTitle: {
    type: Boolean,
    default: false,
  },
});
const style = computed(() => {
  return {
    width: props.width,
    height: props.height,
  };
});
</script>
<style lang="scss" scoped>
.module-title {
  position: relative;
  height: 68px;
  width: 100%;
  text-align: center;
  line-height: 68px;
  font-size: 32px;
  color: #fff;
  background: v-bind('isLandscape ? "linear-gradient(90deg, #1d548b 0%, rgba(2, 26, 46, 0.15) 100%)" : "none"');
  border-bottom: v-bind('isLandscape ? "2px solid #138df5" : "none"');
  &::before,
  &::after {
    display: block;
    position: absolute;
    content: '';
    top: 50%;
    transform: translateY(-50%);
    width: 51px;
    height: 65px;
    background-image: url(@/assets/project/title_arrows.png);
    background-repeat: no-repeat;
  }

  &::after {
    display: v-bind('isLandscape ? "none" : "block"');
    right: 0;
    transform: translateY(-50%) rotate(180deg);
  }

  .title-bg {
    position: absolute;
    left: 0;
    height: 114px;
    width: 100%;
    top: 50%;
    margin-top: -57px;
    background-image: url(@/assets/project/title_bg.png);
    background-repeat: no-repeat;
    background-size: calc(100% + 40px) 114px;
    background-position: -20px;
    z-index: -1;
  }
}

.module-content {
  position: relative;
}
</style>
