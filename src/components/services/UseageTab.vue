<template>
  <div :class="['tab-wrap', `tab-${themeColor}`]">
    <span class="icon-wrap">
      <slot name="img-context" />
    </span>
    <div class="content-wrap">
      <div class="content-data-wrap">
        <span class="content-data">{{ useageData }}</span>
        <span class="content-unit">{{ useageUnit }}</span>
      </div>
      <slot name="content-info" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Index',
  props: {
    themeColor: {
      type: String,
      default: 'electron',
    },
    trendDirect: {
      type: String,
      default: 'up',
    },
    useageData: {
      type: Number,
      default: 0,
    },
    useageUnit: {
      type: String,
      default: 'kwh',
    },
    useageDesc: {
      type: String,
      default: '年度用电',
    },
    trendData: {
      type: Number,
      default: 0,
    },
  },
};
</script>

<style lang="scss" scoped>
$electronColor: #28d4ae;
$waterColor: #6eccfc;
.tab-wrap {
  flex: 1;
  display: flex;
  background: rgba(53, 88, 157, 0.2);
  padding: 20px 8px 20px 45px;
  margin: 0 5px;
  .icon-wrap {
    display: block;
    align-items: center;
    width: 70px;
    height: 70px;
    img {
      display: block;
      width: 100%;
      height: 100%;
    }
  }
  .content-wrap {
    flex: 1;
    align-items: center;
    margin-left: 20px;
  }
  .content-data {
    font-size: 40px;
    /*line-height: 20px;*/
    color: $waterColor;
  }
  .content-unit {
    font-size: 28px;
    /*line-height: 20px;*/
    color: $waterColor;
  }
  .content-desc {
    font-size: 28px;
    /*line-height: 20px;*/
  }
  &.tab-electron {
    .content-data,
    .content-unit {
      color: $electronColor;
    }
  }
}
</style>
