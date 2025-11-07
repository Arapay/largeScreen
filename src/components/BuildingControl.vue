<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import { ref } from 'vue';
const device = ref([
  { id: 1, name: '插座', value: 98 },
  { id: 2, name: '人体红外传感器', value: 72 },
  { id: 3, name: '智能球灯泡', value: 36 },
  { id: 4, name: '智能门铃', value: 36 },
  { id: 5, name: '净水器', value: 36 },
]);
</script>
<template>
  <ModuleBox title="楼控设计系统">
    <div class="device-container">
      <div v-for="i in device" :key="i.id" class="progress">
        <div class="headtext">
          <span>{{ i.name }}</span>
          <span>{{ i.value }}</span>
        </div>
        <el-progress :percentage="i.value" :stroke-width="14" />
      </div>
    </div>
  </ModuleBox>
</template>

<style lang="scss">
.el-progress-bar__inner {
  background-color: unset;
  background-image: linear-gradient(to right, #3a94ea, #1db4df);
}
.el-progress-bar__outer {
  height: 14px !important;
  background-color: #1f406b;
}
.el-progress__text {
  display: none;
}
.device-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 533px;
  margin-top: 31px;
  margin-bottom: 40px;
  .progress {
    flex: 1;
    margin-bottom: 20px;
  }
  .headtext {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    color: #fff;
    span {
      font-size: 28px;
      font-weight: 300;
      font-family: 'PingFangSC-Regular';
    }
  }
}
</style>
