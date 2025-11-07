<script setup>
import { debounce } from '@/utils';
import { useAppStore } from '@/store/appStore';
import { onMounted, onUnmounted } from 'vue';
const APP_STORE = useAppStore();
import icc_datas from '@/data/icc_datas';

function getScale() {
  const { width = 1920, height = 1080 } = APP_STORE.statedScreenSize;
  const ww = window.innerWidth / width;
  const wh = window.innerHeight / height;
  const obj = {
    scale: ww < wh ? ww : wh,
    screenSize: {
      width: window.innerWidth,
      height: window.innerHeight,
    },
  };
  return obj;
}

function setScale() {
  checkScreenOrientation();
  const { scale, screenSize } = getScale();
  APP_STORE.setScale(scale);
  APP_STORE.setScreenSize(screenSize);
}

function checkScreenOrientation() {
  const isLandscape = window.innerWidth > window.innerHeight;
  APP_STORE.setIsLandscape(isLandscape);
  APP_STORE.setStatedScreenSize(isLandscape);
}

onMounted(() => {
  setScale();
  icc_datas.init();
  window.addEventListener('resize', debounce(setScale, 100));
});

onUnmounted(() => {
  window.removeEventListener('resize', debounce(setScale, 100));
});
</script>

<template>
  <router-view />
</template>
