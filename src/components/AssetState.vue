import ModuleBox from '@/components/libs/ModuleBox.vue';
<template>
  <ModuleBox title="资产动态">
    <PieCharts :data-config="dataConfig" />
  </ModuleBox>
</template>
<script setup>
import ModuleBox from './libs/ModuleBox.vue';
import PieCharts from './libs/PieCharts.vue';
import { reactive } from 'vue';

const dataConfig = reactive({
  data: [
    { value: 1048, name: '闲置', proportion: 0.36 },
    { value: 735, name: '在用', proportion: 0.2 },
    { value: 580, name: '维修中', proportion: 0.16 },
    { value: 484, name: '调拨中', proportion: 0.1 },
    { value: 300, name: '报废', proportion: 0.09 },
    { value: 300, name: '其他', proportion: 0.09 },
  ],
  legendFormatter: function (name) {
    const data = dataConfig.data.find((v) => v.name === name);
    return ` ${name}  |  ${data.proportion * 100}%   ${data.value}`;
  },
});
</script>
<style lang="scss" scoped></style>
