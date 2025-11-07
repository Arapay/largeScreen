import ModuleBox from '@/components/libs/ModuleBox.vue';
<template>
  <ModuleBox title="资产统计">
    <BarCharts :data-config="dataConfig" />
  </ModuleBox>
</template>
<script setup>
import BarCharts from './libs/BarCharts.vue';
import ModuleBox from './libs/ModuleBox.vue';
import { reactive } from 'vue';

const dataConfig = reactive({
  data: [
    {
      name: '土地房屋及',
      value: 210,
    },
    {
      name: '通用设备',
      value: 100,
    },
    {
      name: '专用设备',
      value: 90,
    },
    {
      name: '文物和陈列品',
      value: 30,
    },
    {
      name: '图书及档案',
      value: 150,
    },
  ],
});
</script>
<style lang="scss" scoped></style>
