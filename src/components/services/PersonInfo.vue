<template>
  <div class="parking-inner-info-wrap">
    <img class="bgImg" src="@/assets/images/person-box.png" alt="" />
    <div class="parking-process-wrap">
      <el-progress
        type="circle"
        :percentage="percentage"
        :stroke-width="strokeWidth"
        :stroke-linecap="strokeLinecap"
        :color="progressColor"
        :width="svgWidth"
        :show-text="textShow"
      />
      <div class="icon-wrap">
        <slot name="icon-wrap" />
      </div>
    </div>
    <div class="parking-info">
      <span>{{ personNum }}</span>
      <span>{{ personType }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Index',
  props: {
    percentage: {
      type: Number,
      default: 0,
    },
    progressColor: {
      type: String,
      default: '#21DB9C',
    },
    personType: {
      type: String,
      default: '员工',
    },
    personNum: {
      type: Number,
      default: 10323,
    },
  },
  data() {
    return {
      svgWidth: 150,
      textShow: false,
      strokeWidth: 18,
      strokeLinecap: 'butt',
    };
  },
  mounted() {
    // const height = this.$el.offsetHeight
    // const width = this.$el.offsetWidth
    // this.$el.querySelector('.bgImg').style.height = height + 'px'
    // this.$el.querySelector('.bgImg').style.width = width + 'px'
  },
};
</script>

<style lang="scss" scoped>
.parking-inner-info-wrap {
  width: 30%;
  display: flex;
  justify-content: center;
  .parking-process-wrap {
    position: absolute;
    top: 14%;
    display: flex;
    justify-content: center;
    width: 100%;
  }
  .icon-wrap {
    position: absolute;
    top: 30%;

    img {
      width: 66px;
      height: 65px;
    }
  }
  .parking-info {
    position: absolute;
    color: #fff;
    top: 45%;
    text-align: center;
    span {
      display: inline-block;
      width: 100%;
      &:nth-child(1) {
        font-size: 36px;
        font-weight: 500;
        line-height: 60px;
      }
      &:nth-child(2) {
        font-size: 28px;
        font-weight: 300;
        line-height: 64px;
      }
    }
  }
}
</style>
