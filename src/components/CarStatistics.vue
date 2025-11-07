<template>
  <ModuleBox title="人车数量统计">
    <div class="man-num">
      <div>
        <img src="~@/assets/project/icon_01.png" alt="" srcset="" />
      </div>
      <div>
        <p>当前园区人数</p>
        <p>{{ data.current }}<span>人</span></p>
      </div>
    </div>
    <div class="car-num">
      <Model3d background-image="car" :frame-num="24" :width="343" :height="169.8" />
      <div class="numbers">
        <div class="in">
          <p>车辆总数</p>
          <span>{{ data.total }}</span>
        </div>
        <div class="out">
          <p>空闲车位</p>
          <span>{{ data.surplus }}</span>
        </div>
        <div class="on">
          <p>占用车位</p>
          <span>{{ data.used }}</span>
        </div>
      </div>
    </div>
  </ModuleBox>
</template>
<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import Model3d from '@/components/libs/Model3d.vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({ current: '34500', total: '500', surplus: '492', used: '8' }),
  },
});
</script>
<style lang="scss" scoped>
.man-num {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(14, 72, 140, 0.2);
  margin-top: 29px;
  margin-bottom: 34px;
  height: 200px;
  img {
    width: 224px;
    margin-top: 30px;
  }
  div {
    width: 50%;
    text-align: center;
    & > p {
      text-align: left;
      &:first-child,
      span {
        font-size: 28px;
        line-height: 60px;
      }
      font-size: 42px;
    }
  }
}
.car-num {
  display: flex;
  justify-content: space-between;
  .numbers {
    padding-right: 15px;
    overflow: hidden;
    position: relative;
    &::before {
      content: '';
      display: block;
      width: 4px;
      height: 70%;
      background: #2ba5bb;
      position: absolute;
      top: 54%;
      left: 14px;
      transform: translateY(-50%);
    }
    & > div {
      font-size: 28px;
      display: flex;
      align-items: flex-end;
      padding: 15px 0 15px 10px;
      color: rgba($color: #fff, $alpha: 0.85);
      position: relative;
      padding-left: 60px;
      &::before,
      &::after {
        content: '';
        display: block;
        border-radius: 100%;
        position: absolute;
        left: 0;
        width: 10px;
        height: 10px;
      }
      &::before {
        width: 26px;
        height: 26px;
        border: 4px solid #6ecbfc;
        top: 19.5px;
      }
      &::after {
        left: 11px;
        bottom: 16px;
        background: #fff;
      }
      p {
        width: 113px;
        margin-right: 17px;
      }
      span {
        font-size: 42px;
        line-height: 24px;
      }
      &.out {
        span {
          color: #67b6ff;
        }
      }
      &.on {
        span {
          color: #28d4ae;
        }
      }
    }
  }
}
</style>
