<script setup>
// import Slider from './slider'
import { useAppStore } from '@/store/appStore';
import dayjs from 'dayjs';
import { api_send, api_register } from '@/utils/uePlayer/litAPI';
import { ref, reactive, watch, computed, onUnmounted } from 'vue';
import { debounce } from '@/utils';

const APP_STORE = useAppStore();
const { scale } = APP_STORE;
const isSync = ref(false);
const active = ref(-1);
const timeSplit = [0, 6, 12, 18, 24];
let getMoment = null;
const list = [
  {
    code: 0,
    time: '6:00:00',
    text: '早晨',
    width: 72,
    img: new URL('@/assets/images/time1.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/time1_active.png', import.meta.url).href,
  },
  {
    code: 1,
    time: '12:00:00',
    text: '中午',
    width: 72,
    img: new URL('@/assets/images/time2.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/time2_active.png', import.meta.url).href,
  },
  {
    code: 2,
    time: '18:00:00',
    text: '傍晚',
    width: 72,
    img: new URL('@/assets/images/time3.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/time3_active.png', import.meta.url).href,
  },
  {
    code: 3,
    time: '24:00:00',
    text: '夜晚',
    width: 60,
    img: new URL('@/assets/images/time4.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/time4_active.png', import.meta.url).href,
  },
];
const value = ref(getCurrentTime());
const sliderDragging = computed(() => {
  // if (this.$refs['slider']) {
  //   return this.$refs['slider'].dragging
  // }
  return false;
});
const timeStr = computed(() => {
  const h = `00${parseInt(value.value / 60)}`.slice(-2);
  const m = `00${value.value % 60}`.slice(-2);
  const time = `${h}:${m}:00`;
  return time;
});
setUE4Time();
onUnmounted(() => {
  cancelTimeSync();
});
watch(
  () => isSync.value,
  (val) => {
    if (val) {
      active.value = -1;
      setTimeSync();
    } else {
      cancelTimeSync();
    }
  },
);
watch(
  () => value.value,
  (val) => {
    // 设置每满15分钟调用一次接口，避免在时间同步时频繁调用
    if (val % 15 === 0) {
      setUE4Time();
    }
  },
);
function getCurrentTime() {
  const time = dayjs().format('HH:mm').split(':');
  const val = time[0] * 60 + time[1] * 1;
  return val;
}

function setUE4Time(immediate = false) {
  // 如果是拖拽过程中应进行防抖处理，降低接口调用频率。拖拽结束后会触发change事件，可以在change时间中调用此方法
  if (sliderDragging.value && !immediate) {
    // return
  }
  const jsondata = {
    env_time: timeStr.value,
  };
  api_send('SetEnvTime', jsondata, (e) => {
    console.log('设置光照');
    // 接口回调
  });
}
function formatTooltip(val) {
  const h = `00${parseInt(val / 60)}`.slice(-2);
  const m = `00${val % 60}`.slice(-2);
  return `${h}:${m}`;
}

function onClick(time) {
  value.value = time * 60;
  active.value = -1;
  cancelTimeSync();
  setUE4Time();
}
function onSelect(item) {
  const time = item.time.split(':');
  value.value = parseInt(time[0]) * 60 + parseInt(time[1]);
  active.value = item.code;
  cancelTimeSync();
  setUE4Time();
}
function onSliderChange() {
  active.value = -1;
  cancelTimeSync();
  debounce(setUE4Time(), 1000);
}
function cancelTimeSync() {
  clearInterval(getMoment);
  isSync.value = false;
}
function setTimeSync() {
  setValue();
  // 开启时间同步时立即执行一次
  setUE4Time(true);
  getMoment = setInterval(() => {
    setValue();
  }, 1000);
}
function setValue() {
  const hour = dayjs().hour();
  const minute = dayjs().minute();
  value.value = hour * 60 + minute;
}
</script>

<template>
  <div class="time-tool">
    <div class="title">光照模拟</div>
    <div class="time-slider">
      <div class="time-split">
        <span v-for="time in timeSplit" :key="time" @click="onClick(time)">{{ time }}</span>
      </div>
      <!-- <slider ref="slider" v-model="value" :scale="scale" :max="1440" :step="15" :format-tooltip="formatTooltip" @change="onSliderChange" /> -->
    </div>
    <div class="content">
      <div
        v-for="item in list"
        :key="item.code"
        class="content-item"
        :class="{ active: active === item.code }"
        @click="onSelect(item)"
      >
        <img :width="item.width" :src="active === item.code ? item.activeImg : item.img" :alt="item.text" />
        <span>{{ item.text }}</span>
      </div>
    </div>
    <div class="bottom">
      <span>时间与现实同步</span>
      <el-switch
        v-model="isSync"
        active-color="#1D9DDF"
        inactive-color="#234A72"
        :active-value="true"
        :inactive-value="false"
        :width="85"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.time-tool {
  pointer-events: initial;
  width: 460px;
  border-radius: 20px;
  overflow: hidden;
  background: rgba(21, 33, 53, 0.6);

  .title {
    height: 64px;
    background: #305f9f;
    padding: 0 20px;
    font-size: 36px;
    line-height: 64px;
    font-family: PingFangSC-Regular;
    font-weight: 400;
    color: #fff;
  }

  :deep(.time-slider) {
    margin: 30px 30px 0;
    .time-split {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 28px;
      margin: 0 -1em;
      span {
        width: 2em;
        text-align: center;
        cursor: pointer;
        &:hover {
          transform: scale(1.2);
        }
      }
    }
    .el-slider {
      width: 100%;
      .el-slider__runway {
        height: 16px;
        margin: 20px 0;
        background: #184c81;
        border-radius: 8px;
        .el-slider__bar {
          display: none;
        }
        .el-slider__button-wrapper {
          top: -10px;
          .el-slider__button {
            height: 32px;
            width: 32px;
            background: #6eaafc;
            border: 2px solid #fff;
          }
        }
      }
    }
  }

  .content {
    margin: 0 20px;
    display: flex;
    flex-flow: wrap;
    margin-bottom: 20px;
    font-size: 28px;
    color: #ffffff;
    .content-item {
      cursor: pointer;
      padding: 20px 0;
      width: 50%;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      &.active {
        span {
          font-family: PingFang SC;
          font-weight: 400;
          background: linear-gradient(180deg, #ff6e02 0%, #ffffbd 0%, #ffb96d 100%);
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }
      img {
        margin-bottom: 20px;
      }
      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }
      &:nth-child(odd) {
        &::after {
          content: '';
          width: 2px;
          height: 103px;
          border: 2px solid #4d7fa7;
          box-sizing: border-box;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }
      }
    }
  }
  :deep(.bottom) {
    height: 64px;
    background: #183256;
    padding: 0 28px;
    display: flex;
    justify-content: space-between;
    font-size: 28px;
    align-items: center;
    .el-switch {
      height: 40px;
      line-height: 40px;
      .el-switch__core {
        height: 40px;
        border-radius: 20px;
        &::after {
          width: 40px;
          height: 40px;
          top: 0px;
          left: 0px;
        }
        .el-switch__action {
          width: 32px;
          height: 32px;
          left: 8px;
        }
      }
      &.is-checked {
        .el-switch__core {
          .el-switch__action {
            left: calc(100% - 38px);
          }
        }
      }
    }
  }
}
</style>
