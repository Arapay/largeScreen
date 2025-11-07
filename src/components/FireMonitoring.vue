<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';

export default {
  name: 'FireMonitoring',
  components: {
    ModuleBox,
  },
  props: {
    ele: {
      type: String,
      default: '6548',
    },
    temperature: {
      type: String,
      default: '80',
    },
  },
  data() {
    return {};
  },
};
</script>
<template>
  <ModuleBox title="电器火灾监控" width="100%" height="600px">
    <div class="Monitoring-container">
      <div class="info">
        <div class="info-box">
          <p>6548<span>KA</span></p>
          <p>电流</p>
        </div>
        <div class="info-box">
          <p>1704<span>KV</span></p>
          <p>电压</p>
        </div>
      </div>
      <div class="Monitoring-warp">
        <div :class="ele >= 8000 ? 'error' : 'common'">
          <p>
            <span>{{ ele }}</span
            >KA<br />剩余电量
          </p>
        </div>
        <div :class="temperature >= 80 ? 'error' : 'common'">
          <p>
            <span>{{ temperature }}</span
            >℃<br />温度
          </p>
        </div>
      </div>
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.Monitoring-container {
  pointer-events: none;
  margin-top: 41px;
  margin-bottom: 80px;
  position: relative;
}
.info {
  pointer-events: none;
  display: flex;
  // margin: 0 34px 10px;
  .info-box {
    width: 50%;
    height: 140px;
    margin: 0 5px;
    background: rgba(26, 84, 155, 0.2);
    color: rgba(255, 255, 255, 0.85);
    padding-left: 135px;
    padding-top: 22px;
    background-position: 39px center;

    &:nth-child(1) {
      background-size: 70px;
      background-image: url('@/assets/project/icon_36.JPG');
      background-repeat: no-repeat;
    }
    &:nth-child(2) {
      background-size: 70px;
      background-image: url('@/assets/project/icon_37.JPG');
      background-repeat: no-repeat;
      p {
        &:nth-child(1) {
          font-size: 36px;
          font-weight: 400;
          color: rgba(103, 182, 255, 1);
          span {
            font-size: 28px;
            color: rgba(103, 182, 255, 1);
          }
        }
      }
    }
    p {
      width: 100%;
      height: 32px;
      margin-bottom: 15px;
      font-size: 28px;
      &:nth-child(1) {
        font-size: 36px;
        color: #28d4ae;
        font-weight: 400;
        span {
          font-size: 28px;
          color: #28d4ae;
        }
      }
    }
  }
}
.Monitoring-warp {
  width: 100%;
  height: 220px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 42px;
  font-size: 28px;
  span {
    font-size: 40px;
    font-weight: 600;
  }
  .common {
    text-align: center;
    background-position: 50%;
    width: 50%;
    height: 220px;
    display: flex;
    align-items: center;
    background-image: url('@/assets/project/icon_26.png');
    background-repeat: no-repeat;
    justify-content: center;
  }
  .error {
    width: 50%;
    height: 220px;
    background-position: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    background-image: url('@/assets/project/icon_27.png');
    background-repeat: no-repeat;
  }
}
</style>
