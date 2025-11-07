<template>
  <ModuleBox title="工单统计">
    <div class="workspace">
      <div v-for="i in items" :key="i.id" class="WorkSummary" @click="changeSelectedItem(i.id)">
        <div :class="i.icon" />
        <div class="textitems">
          <div class="device-base-item-date">{{ i.num }}</div>
          <div class="device-base-item-title">{{ i.title }}</div>
        </div>
      </div>
    </div>
    <WorkOrderInfo ref="woi" />
  </ModuleBox>
</template>
<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import WorkOrderInfo from '@/components/services/WorkOrderInfo.vue';

export default {
  components: { ModuleBox, WorkOrderInfo },
  data() {
    return {
      selectedItem: null,
      items: [
        { id: 1, title: '已处理', num: 15, icon: 'icon_09' },
        { id: 2, title: '处理中', num: 15, icon: 'icon_10' },
        { id: 3, title: '未处理', num: 15, icon: 'icon_11' },
      ],
    };
  },
  methods: {
    changeSelectedItem(id) {
      this.selectedItem = id;
      this.$refs.woi.status_show = id;
    },
  },
};
</script>

<style lang="scss" scoped>
.workspace {
  display: flex;
  justify-content: space-between;
}
.WorkSummary {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-top: 57px;
  margin-bottom: 36px;
  margin-left: 8px;
  padding-left: 10px;
  // position: relative;
  align-items: center;
  pointer-events: initial; //鼠标交互事件！
}
.WorkSummary:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 10%;
  cursor: pointer;
}
.icon_09 {
  width: 60px;
  height: 60px;
  background-image: url(@/assets/project/icon_09.png);
  background-repeat: no-repeat;
}
.icon_10 {
  width: 60px;
  height: 60px;
  background-image: url(@/assets/project/icon_10.png);
  background-repeat: no-repeat;
}
.icon_11 {
  width: 60px;
  height: 60px;
  background-image: url(@/assets/project/icon_11.png);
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
</style>
