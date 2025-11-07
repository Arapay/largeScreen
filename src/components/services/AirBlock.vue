<template>
  <div>
    <div :class="['air-block', size]" :style="bgStyle">
      <div class="outer-circle">
        <div class="inner-circle">
          <img :src="picSrc" alt="" class="image" />
        </div>
      </div>
      <div class="title">{{ title }}</div>
      <div class="data" :style="dataStyle">{{ data }}</div>
    </div>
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
      return new URL(`../../assets/project/${this.imgName}.png`, import.meta.url).href;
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
  padding: 20px;
  display: flex;
  flex-direction: column; /* 垂直排列 */
  align-items: center; /* 水平居中对齐 */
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
  .container {
    display: flex;
    flex-direction: column; /* 垂直排列 */
    justify-content: center; /* 垂直居中 */
    align-items: center; /* 水平居中 */
  }

  .outer-circle {
    //position: relative;
    //position: absolute;
    width: 107px; /* 调整内圆的宽度 */
    height: 107px; /* 调整内圆的高度 */
    border-radius: 50%;
    background-color: rgba(110, 170, 252, 0.4);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .inner-circle {
    //position: absolute;
    top: 50%;
    left: 50%;
    width: 85px;
    height: 85px;
    border-radius: 50%;
    background-color: #6eaafc;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .image {
    //position: absolute;
    top: 50%;
    left: 50%;
    width: 46px;
    height: 50px;
    //margin: 24px 0 12px;
  }

  .title {
    width: 100%;
    font-size: 24px;
    margin-top: 10px;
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
