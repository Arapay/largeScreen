<script setup>
import dayjs from 'dayjs';
import { computed, reactive, ref, onUnmounted } from 'vue';
import WeatherTimeCtr from '@/components/WeatherTimeCtr.vue';

const time = ref('');
let getMoment = null;
const date = computed(() => dayjs(time.value).format('YYYY-MM-DD').replace(/-/g, '.'));
const moment = computed(() => dayjs(time.value).format('HH:mm:ss'));
const isshowWeather = ref(false);

function initDateFun() {
  time.value = dayjs();
  getMoment = setInterval(() => {
    time.value = dayjs();
  }, 1000);
}
initDateFun();
onUnmounted(() => {
  clearInterval(getMoment);
  getMoment = null;
});
function showWeatherTime() {
  isshowWeather.value = !isshowWeather.value;
}

// ---------- 父子组件调用Demo ----------
// const emit = defineEmits(['TODO_1', 'TODO_2'])
// function TODO() {
//   emit('TODO_1')
// }
// defineExpose({
//   initDateFun
// })
</script>

<template>
  <div class="layout-header">
    <div class="bg" />
    <div class="top-left">
      <div class="date">
        <span class="time">{{ date }}</span>
        <span class="time">{{ moment }}</span>
      </div>
    </div>
    <div class="top_right">
      <div class="button-group">
        <span class="icon" @click="showWeatherTime">
          <img src="@/assets/images/weather-icon.png" alt="" />
        </span>
      </div>
    </div>
    <WeatherTimeCtr v-show="isshowWeather" ref="WT_Ctl" />
  </div>
</template>

<style lang="scss" scoped>
.layout-header {
  display: flex;
  position: fixed;
  width: 100%;
  height: 171px;
  z-index: 1000;
  .bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url('@/assets/project/head_bg.png');
    background-position: top center;
    background-repeat: no-repeat;
  }
  .top-left {
    display: flex;
    position: absolute;
    left: 25px;
    top: 75px;
    align-items: center;
  }
  .top_right {
    display: flex;
    position: absolute;
    right: 25px;
    top: 75px;
    align-items: center;
    .button-group {
      pointer-events: initial;
      .icon {
        cursor: pointer;
        pointer-events: initial;
      }
    }
  }
  .date {
    width: 160px;
    font-size: 40px;
    z-index: 1;
    display: flex;
    align-items: flex-end;
    .time {
      font-size: 30px;
      font-weight: 400;
      margin-bottom: 9px;
      &:nth-child(2) {
        margin-left: 20px;
      }
    }
  }
}
</style>
