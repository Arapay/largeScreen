<template>
  <div class="info-wrap">
    <span class="content-desc">
      <span class="desc">{{ infoDesc }}</span>
      <slot name="info-data" />
    </span>
    <!-- <span :class="['content-trend-wrap',`trend-${direct}`]">
      <i class="trend-icon" />
      <span class="trend-data">{{ trendData }}%</span>
    </span> -->
  </div>
</template>

<script>
export default {
  name: 'UseageInfo',
  props: {
    infoDesc: {
      type: String,
      default: '',
    },
    direct: {
      type: String,
      default: 'up',
    },
    trendData: {
      type: Number,
      default: 0,
    },
  },
};
</script>

<style lang="scss" scoped>
.info-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  overflow: hidden;
  .content-desc {
    color: #fff;
    font-size: 28px;
    .desc {
      display: inline-block;
      vertical-align: middle;
    }
  }
  .content-trend-wrap {
    font-size: 0;
    padding: 6px 10px;
    background-color: #9a4222;
    border-radius: 4px;
    // .trend-icon{
    //     display: inline-block;
    //     width: 11px;
    //     height: 20px;
    //     margin-right: 5px;
    //     background: url("@/assets/image/arrow_up.png") center / contain no-repeat;
    // }
    .trend-data {
      font-size: 26px;
      color: #fff;
    }
    &.trend-down {
      background-color: #3e7b46;
      .trend-icon {
        transform: rotate(180deg);
      }
    }
  }
}
</style>
