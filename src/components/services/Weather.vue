<script setup>
import { api_send, api_register } from '@/utils/uePlayer/litAPI';
// import { getWeather } from '@/api/index/roam'
import { ref, watch } from 'vue';
const isSync = ref(false);
const active = ref('Sunny');
const list = [
  {
    code: '晴天',
    text: '晴天',
    width: 72,
    img: new URL('@/assets/images/weather1.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/weather1_active.png', import.meta.url).href,
  },
  {
    code: '多云',
    text: '多云',
    width: 75,
    img: new URL('@/assets/images/weather2.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/weather2_active.png', import.meta.url).href,
  },
  {
    code: '小雨',
    text: '小雨',
    width: 66,
    img: new URL('@/assets/images/weather3.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/weather3_active.png', import.meta.url).href,
  },
  {
    code: '小雪',
    text: '小雪',
    width: 60,
    img: new URL('@/assets/images/weather4.png', import.meta.url).href,
    activeImg: new URL('@/assets/images/weather4_active.png', import.meta.url).href,
  },
];
watch(
  () => active.value,
  (val) => {
    setUE4Weather(val);
  },
);
setUE4Weather();

function setUE4Weather(weather) {
  // 晴天
  // 多云
  // 阴天
  // 小雨
  // 中雨
  // 大雨
  // 暴雨
  // 雷阵雨
  // 雾
  // 小雪
  // 中雪
  // 大雪
  // 暴雪
  // 雨夹雪
  // console.log(weather)
  const jsondata = {
    env_weather: weather,
  };
  api_send('SetEnvWeather', jsondata, (e) => {
    console.log('设置天气');
    console.log(e);
    // 接口回调
  });
}

function getWeatherFormNet() {
  // 调用接口获取天气
}

function onSelect(item) {
  active.value = item.code;
  isSync.value = false;
}
</script>

<template>
  <div class="time-tool">
    <div class="title">天气模拟</div>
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
    <!-- <div class="bottom">
      <span>天气与现实同步</span>
      <el-switch v-model="isSync" active-color="#1D9DDF" inactive-color="#234A72" :active-value="true" :inactive-value="false" :width="85" />
    </div> -->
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

  .content {
    margin: 20px 20px 0;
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
      }
      &.is-checked {
        .el-switch__core::after {
          left: 100%;
          margin-left: -40px;
        }
      }
    }
  }
}
</style>
