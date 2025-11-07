<script setup>
import dayjs from 'dayjs';
import { computed, reactive, ref, onUnmounted, h } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import WeatherTimeCtr from '@/components/WeatherTimeCtr.vue';
const route = useRoute();
const router = useRouter();
const routeList = reactive([
  {
    path: '/dashboard/index',
    name: '总览',
    icon: '01',
  },
  {
    path: '/personnel/index',
    name: '人员',
    icon: '02',
  },
  {
    path: '/car/index',
    name: '车辆',
    icon: '03',
  },
  {
    path: '/device/index',
    name: '设备',
    icon: '04',
  },
  {
    path: '/security/index',
    name: '安防',
    icon: '05',
  },
  {
    path: '/energy/index',
    name: '能耗',
    icon: '06',
  },
  {
    path: '/fire/index',
    name: '消防',
    icon: '07',
  },
  // {
  //   path: '/illumination/index',
  //   name: '照明',
  //   icon: '50',
  // },
  {
    path: '/affair/index',
    name: '事件',
    icon: '08',
  },
]);
function toView(route) {
  router.push(route.path);
}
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
    <div class="logo">
      <!-- <p>皖能智能管控中心</p> -->
      <img style="margin-left: 100px" src="~@/assets/project/landscape/logo.png" alt="" />
    </div>
    <div class="right">
      <div class="nav">
        <div
          v-for="routeItem in routeList"
          :key="routeItem.path"
          class="nav-item"
          :class="[route.path == routeItem.path ? 'active' : '']"
          @click="toView(routeItem)"
        >
          <span class="nav-item-bg"></span>
          <i class="icon" :class="`nav-icon-${routeItem.icon}`"></i>
          <span class="nav-name">{{ routeItem.name }}</span>
        </div>
      </div>
      <div class="tools">
        <span class="icon" @click="showWeatherTime">
          <img src="@/assets/images/weather-icon.png" alt="" />
        </span>
        <div>
          <div class="date_time">
            <span class="moment">{{ moment }}</span>
            <span class="date">{{ date }}</span>
          </div>
          <div class="weather"></div>
        </div>
      </div>
    </div>
  </div>
  <WeatherTimeCtr v-show="isshowWeather" ref="WT_Ctl" />
</template>

<style lang="scss" scoped>
.layout-header {
  height: 164px;
  padding-bottom: 44px;
  margin-bottom: 70px;
  display: flex;
  background-image: url('@/assets/project/landscape/nav_bg.png');
  background-position: 0 0;
  background-size: 100% 164px;
  background-repeat: no-repeat;
  .logo {
    width: 1086px;
    height: 100%;
    height: 234px;
    background-image: url('@/assets/project/landscape/logo_bg.png');
    background-repeat: no-repeat;
    background-size: 100%;
    p {
      font-size: 70px;
      text-align: center;
      margin-right: 180px;
      line-height: 144px;
      font-weight: bold;
      transform: skewY(-20deg) rotateZ(20deg);
      font-family: auto;
    }
  }

  .right {
    display: flex;
    flex: 1;
    width: 0;
    height: 120px;
    align-items: stretch;
    .nav {
      flex: 1;
      width: 0;
      pointer-events: initial;
      display: flex;
      align-items: center;
      justify-content: left;
      margin-left: -60px;
      .nav-item {
        font-size: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100px;
        position: relative;
        cursor: pointer;
        margin: 0 30px;
        &:hover {
          .nav-item-bg {
            opacity: 0.5;
          }
        }
        &-bg {
          display: block;
          position: absolute;
          top: 54%;
          width: 150%;
          height: 65%;
          border: 4px solid #05c1ff;
          // border-image: linear-gradient(0deg, #05c1ff, #1787de) 10 10;
          background: linear-gradient(0deg, #2269b9 0%, rgba(14, 41, 65, 0) 100%);
          border-radius: 20px;
          z-index: -1;
          transform: skewY(-30deg) rotateZ(30deg) translateX(-10%) translateY(-50%) scale(0.85);
          opacity: 0;
          transition: all 0.3s ease-out;
        }
        &.active {
          .nav-item-bg {
            // display: block;
            opacity: 1;
            transform: skewY(-35deg) rotateZ(35deg) translateX(-10%) translateY(-50%) scale(1);
          }
        }
        .icon {
          display: inline-block;
          width: 40px;
          height: 40px;
          margin-left: 20px;
          background-repeat: no-repeat;
          margin-right: 20px;
          background-size: 100%;
          margin-top: 5px;
        }
        .nav-name {
          margin-right: 20px;
          color: #ffffff;
        }
        .nav-icon {
          &-01 {
            background-image: url(@/assets/project/landscape/nav_icon_01.png);
            background-size: 34px 35px;
          }
          &-02 {
            background-image: url(@/assets/project/landscape/nav_icon_02.png);
            background-size: 43px 34px;
          }
          &-03 {
            background-image: url(@/assets/project/landscape/nav_icon_03.png);
            background-size: 38px 34px;
          }
          &-04 {
            background-image: url(@/assets/project/landscape/nav_icon_04.png);
            background-size: 35px 33px;
          }
          &-05 {
            background-image: url(@/assets/project/landscape/nav_icon_05.png);
            background-size: 40px 40px;
          }
          &-06 {
            background-image: url(@/assets/project/landscape/nav_icon_06.png);
            background-size: 25px 38px;
          }
          &-07 {
            background-image: url(@/assets/project/landscape/nav_icon_07.png);
            background-size: 36px 40px;
          }
          &-08 {
            background-image: url(@/assets/project/landscape/nav_icon_08.png);
            background-size: 40px 37px;
          }
          &-50 {
            background-image: url(@/assets/project/landscape/icon_50.png);
            background-size: 40px 38px;
          }
        }
      }
    }
    .tools {
      display: flex;
      width: 500px;
      align-items: center;
      justify-content: right;
      * {
        pointer-events: initial;
      }
      .date_time {
        width: 300px;
        display: flex;
        flex-wrap: wrap;
        padding: 0 40px;
        justify-content: right;
        position: relative;
        &::after {
          content: '';
          width: 2px;
          height: 61px;
          background-color: #fff;
          opacity: 0.3;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }
        span {
          width: 100%;
          font-size: 28px;
          text-align: right;
          &:first-child {
            font-size: 46px;
          }
        }
      }
    }
  }
}
</style>
