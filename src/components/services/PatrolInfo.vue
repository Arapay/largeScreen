<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';

export default {
  name: 'FireMonitoring',
  components: {},
  props: {
    status: {
      type: String,
      default: '已处理',
    },
    name: {
      type: String,
      default: '火灾告警',
    },
    content: {
      type: String,
      default: '设备机房内烟雾浓度超标',
    },
    person: {
      type: String,
      default: '张三',
    },
    time: {
      type: String,
      default: '2022-12-03 09:14',
    },
  },
  data() {
    return {};
  },
};
</script>
<template>
  <div class="info">
    <div class="info-box">
      <p>
        {{ name }}——
        <span>{{ content }}</span>
        <span :class="status == '已处理' ? 'normal' : status == '未处理' ? 'error' : 'warn'">{{ status }} </span>
      </p>
      <p>
        {{ person }}<span>{{ time }}</span>
      </p>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.info {
  pointer-events: none;
  display: flex;
  // margin: 0 34px 10px;
  .info-box {
    width: 100%;
    height: 135px;
    margin: 0 5px;
    background: rgba(26, 84, 155, 0.2);
    color: rgba(255, 255, 255, 0.85);
    padding: 27px;
    margin-bottom: 13px;
  }
  p {
    width: 100%;
    height: 32px;
    margin-bottom: 15px;
    font-size: 24px;
    &:nth-child(1) {
      font-size: 28px;
      color: #fff;
      font-weight: 400;

      span {
        font-size: 28px;
        color: #6eaafc;
        display: inline-block;
        &:nth-child(2) {
          margin-left: 30px;
          text-align: right;
          margin-right: 10px;
          font-size: 28px;
          color: #fff;
          float: right;
          &::before {
            content: '';
            display: inline-block;
            width: 14px;
            height: 14px;
            margin-right: 10px;
          }
          &.normal {
            &::before {
              content: '';
              border-radius: 50%; /* 将正方形设置为圆形 */
              background-color: #28d4ae;
            }
          }
          &.error {
            &::before {
              content: '';
              border-radius: 50%; /* 将正方形设置为圆形 */
              background-color: #f55d3a;
            }
          }
          &.warn {
            &::before {
              content: '';
              border-radius: 50%; /* 将正方形设置为圆形 */
              background-color: #d4ae29;
            }
          }
        }
        &:nth-child(3) {
          flex-basis: 20%;
          text-align: right;
          margin-right: 10px;
          font-size: 28px;
          color: #fff;
          margin-left: 5px;
        }
      }
    }
  }
  span {
    margin-left: 5px;
    font-size: 24px;
  }
}
</style>
