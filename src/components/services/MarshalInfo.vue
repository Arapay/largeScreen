<script>
export default {
  name: 'MarshalInfo',
  components: {},
  props: {
    baseInfo: {
      type: Object,
      default: () => {},
    },

    marshalName: {
      type: String,
      default: '赵晓晨',
    },
    marshalTel: {
      type: String,
      default: '1335748291',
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
        {{ marshalName }}
      </p>
      <p>{{ marshalTel }}</p>
    </div>
    <span>综合楼1楼</span>
  </div>
</template>
<style lang="scss" scoped>
.info {
  pointer-events: none;
  display: flex;
  flex-direction: column;
  margin: 0px 5px;
  width: 50%;
  height: 166px;
  background: rgba(26, 84, 155, 0.2);
  color: rgba(255, 255, 255, 0.85);
  padding: 15px;
  .info-box {
    font-weight: 300;
    padding-left: 109px;
    padding-top: 22px;
    background-position: 0px center;
    background-size: 80px;
    background-image: url('@/assets/project/icon_25.png');
    background-repeat: no-repeat;
    p {
      width: 100%;
      height: 32px;
      margin-bottom: 15px;
      font-size: 24px;
      &:nth-child(1) {
        font-size: 32px;
        font-weight: 500;
      }
    }
  }
  span {
    width: 100%;
    height: 27px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 37px;
    font-size: 24px;
    color: #6eaafc;
    font-weight: 600;
    background-size: 19px 24px;
    background-image: url('@/assets/project/icon_35.JPG');
    background-repeat: no-repeat;
  }
}
</style>
