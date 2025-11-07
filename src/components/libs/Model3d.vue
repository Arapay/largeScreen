<template>
  <div class="model-box" :style="modelBoxStyle">
    <div class="bottom-bg" />
    <div ref="imageBox" class="image-box" :style="styleObj" />
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue';

const props = defineProps({
  width: {
    type: Number,
    default: 200,
  },
  height: {
    type: Number,
    default: 99,
  },
  speed: {
    type: Number,
    default: 150,
  },
  frameNum: {
    type: Number,
    default: 0,
  },
  backgroundImage: {
    type: String,
    default: '',
  },
});

const y = ref(0);
const activeIndex = ref(0);
const intervalFun = ref();

const imgUrl = new URL(`../../assets/images/${props.backgroundImage}.png`, import.meta.url).href;
console.log(imgUrl);
const styleObj = computed(() => {
  return {
    backgroundImage: `url(${imgUrl})`,
    backgroundPositionY: `-${y.value}px`,
  };
});

const modelBoxStyle = computed(() => {
  return {
    width: `${props.width}px`,
    height: `${props.height}px`,
  };
});

const imageBox = ref();

function run() {
  if (activeIndex.value < props.frameNum - 1) {
    activeIndex.value++;
  } else {
    activeIndex.value = 0;
  }
  y.value = activeIndex.value * props.height;
}

function init() {
  clearInterval(intervalFun.value);
  intervalFun.value = setInterval(() => {
    run();
  }, props.speed);
}

onMounted(() => {
  init();
  imageBox.value.addEventListener('mouseover', () => {
    clearInterval(intervalFun.value);
  });
  imageBox.value.addEventListener('mouseout', () => {
    init();
  });
});
</script>

<style lang="scss" scoped>
.model-box {
  position: relative;
  pointer-events: auto;
  .bottom-bg {
    position: absolute;
    background-image: url('@/assets/images/bbg.png');
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
    z-index: 0;
    background-size: 80%;
    bottom: -70%;
    left: 50%;
    transform: translateX(-40%);
  }
  .image-box {
    background-size: 100%;
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>
