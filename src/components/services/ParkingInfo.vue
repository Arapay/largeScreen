<template>
  <div class="parking-inner-info-wrap">
    <img class="bgImg" src="@/assets/images/exihibit-box.png" alt="" />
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
      <div class="parking-desc">
        <span class="parking-type-desc">{{ desc }}</span>
        <span class="parking-percent">{{ percentage }}%</span>
      </div>
      <div class="parking-data">
        <span class="parking-data-used">{{ used }}</span
        >/
        <span class="parking-data-total">{{ total }}</span>
      </div>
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
    desc: {
      type: String,
      default: '小型汽车停车位',
    },
    used: {
      type: Number,
      default: 0,
    },
    total: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      svgWidth: 80,
      textShow: false,
      strokeWidth: 8,
      strokeLinecap: 'butt',
    };
  },
  mounted() {
    const height = this.$el.offsetHeight;
    const width = this.$el.offsetWidth;
    this.$el.querySelector('.bgImg').style.height = height + 'px';
    this.$el.querySelector('.bgImg').style.width = width + 'px';
  },
};
</script>

<style lang="scss" scoped>
.parking-inner-info-wrap {
  .bgImg {
    position: absolute;
    object-fit: fill;
    z-index: -1;
  }
  &:not(:first-child) {
    margin-top: 16px;
  }
  .el-progress-circle {
    svg {
      path:first-child {
        stroke: #133078;
      }
    }
  }
  // background: rgba(6, 16, 72, 0.5);
  // border: 2px solid #4065C6;
  padding: 22px 14px;
  display: flex;
  align-items: center;
  .parking-process-wrap {
    margin-left: 15px;
    position: relative;
    width: 105px;
  }
  .parking-info {
    flex: 1;
  }
  .icon-wrap {
    position: absolute;
    width: 40px;
    top: 22px;
    left: 21px;
    img {
      width: 100%;
    }
  }
  .parking-desc {
    display: flex;
    justify-content: space-between;
  }
  .parking-data {
    margin-top: 8px;
    font-size: 28px;
    font-weight: 600;
    color: #ccc;
    .parking-data-used {
      color: #6eccfc;
    }
  }
  .parking-type-desc {
    font-size: 24px;
    color: rgba(255, 255, 255, 0.65);
  }
  .parking-percent {
    font-size: 28px;
    font-weight: 600;
    color: #fff;
  }
}
</style>
