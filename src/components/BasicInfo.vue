<template>
  <ModuleBox title="基础信息">
    <div class="basic-info">
      <div class="info_item">
        <div class="image-box">
          <img src="~@/assets/project/icon_02.png" alt="" srcset="" />
        </div>
        <div class="info-cont">
          <p>217600 <span>㎡</span></p>
          <p>中心建筑面积</p>
        </div>
      </div>
      <div class="info_item">
        <div class="image-box">
          <img src="~@/assets/project/icon_03.png" alt="" srcset="" />
        </div>
        <div class="info-cont">
          <p>217600 ㎡</p>
          <p>中心建筑面积</p>
        </div>
      </div>
    </div>
  </ModuleBox>
</template>
<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
</script>
<style lang="scss" scoped>
.basic-info {
  display: flex;
  padding-top: 29px;
  padding-bottom: 54px;
  justify-content: space-between;
  .info_item {
    &:first-child {
      margin-right: 20px;
    }
    flex: 1;
    width: 0;
    background: rgba(14, 72, 140, 0.2);
    height: 400px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    padding-top: 69px;
    .image-box {
      width: 252px;
      height: 201px;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .info-cont {
      width: 100%;
      margin-top: -50px;
      text-align: center;
      color: #fff;
      font-size: 28px;
      > p:first-child {
        font-size: 42px;
        line-height: 60px;
        span {
          font-size: 28px;
        }
      }
    }
  }
}
</style>
