<template>
  <div :class="['air-block', size]" :style="bgStyle">
    <img :src="picSrc" alt="" :class="['pic', size]" />
    <p class="title">{{ title }}</p>
    <div class="data" :style="dataStyle">{{ data }}</div>
  </div>
</template>

<script>
export default {
  name: 'AirBlock',
  props: {
    size: {
      type: String,
      default: 'default',
    },
    title: {
      type: String,
      default: '空气质量',
    },
    data: {
      type: String || Number,
      default: '良好',
    },
    imgName: {
      type: String,
      default: 'air1',
    },
    bgStyle: {
      type: Object,
      default: () => {
        return {
          border: '2px solid #6ECCFD',
        };
      },
    },
    dataStyle: {
      type: Object,
      default: () => {
        return {
          background: 'rgba(110, 204, 253, 0.4)',
        };
      },
    },
  },
  data() {
    return {};
  },
  computed: {
    picSrc() {
      return new URL(`../../assets/images/${this.imgName}.png`, import.meta.url).href;
    },
  },
};
</script>

<style lang="scss" scoped>
.air-block {
  width: 220px;
  height: 216px;
  // background: rgba(10, 25, 49, 0.7);
  border: 2px solid #6eccfd;
  border-radius: 16px;
  text-align: center;
  position: relative;
  margin-bottom: 33px;
  &.default {
    width: 220px;
    height: 216px;
    margin-bottom: 33px;
  }
  &.small {
    width: 196px;
    height: 190px;
    margin-bottom: 27px;
  }
  .pic {
    width: 92px;
    height: 92px;
    margin: 24px 0 12px;
    &.default {
      width: 92px;
      height: 92px;
    }
    &.small {
      width: 46px;
      height: 50px;
    }
  }
  .title {
    width: 100%;
    font-size: 24px;
  }
  .data {
    width: 100%;
    height: 48px;
    background: rgba(110, 204, 253, 0.4);
    border-radius: 0px 0px 16px 16px;
    position: absolute;
    bottom: 0;
    font-size: 32px;
    line-height: 48px;
  }
}
</style>
