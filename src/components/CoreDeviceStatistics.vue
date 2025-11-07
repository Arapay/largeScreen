<template>
  <ModuleBox title="核心设备统计">
    <div class="device-base">
      <div v-for="item in items" :key="item.id" class="device-base-item">
        <div class="icon24" />
        <div class="textitems">
          <div class="device-base-item-date">{{ item.date }}</div>
          <div class="device-base-item-title">{{ item.title }}</div>
        </div>
      </div>
    </div>
  </ModuleBox>
</template>

<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
export default {
  components: { ModuleBox },
  data() {
    return {
      items: [
        { id: 1, title: 'WEB-909', date: '08/08' },
        { id: 2, title: '信息服务器', date: '08/12' },
        { id: 3, title: 'BA服务器', date: '08/08' },
        { id: 4, title: 'CVR', date: '08/12' },
        { id: 5, title: 'DOC', date: '08/08' },
        { id: 6, title: '照明模块', date: '08/12' },
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
.device-base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-content: space-between;
  width: 100%;
  height: 484px;
}

.device-base-item {
  flex-basis: 50%;
  height: 33.33%;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 0px;
  .icon24 {
    width: 90px;
    height: 90px;
    margin: 28px 15px 28px 15px;
    background-image: url(@/assets/project/icon_24.png);
    background-repeat: no-repeat;
  }
  .textitems {
    margin-left: 15px;
    margin-bottom: 10px;
  }
  .device-base-item-date {
    width: 95px;
    height: 34px;
    font-size: 36px;
    font-family: 'PingFangSC-Regular';
    font-weight: 500;
    color: #ffffff;
    line-height: 60px;
  }
  .device-base-item-title {
    font-size: 24px;
    font-family: 'PingFangSC-Regular';
    font-weight: 300;
    color: #ffffff;
    line-height: 64px;
    opacity: 0.6;
  }
}
</style>
