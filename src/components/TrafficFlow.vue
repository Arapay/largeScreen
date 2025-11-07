<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartDoubleBar from '@/components/services/ChartDoubleBar.vue';
import icc_datas from '@/data/icc_datas';
import { onMounted, ref } from 'vue';

const oneData = ref({
  xData: Array.from({ length: 12 }, (_, i) => i + 1),
  yData: [120, 200, 150, 80, 70, 101, 130, 25, 14, 27, 25, 23, 21, 15],
});
const twoData = ref({
  xData: Array.from({ length: 12 }, (_, i) => i + 1),
  yData: [200, 120, 150, 80, 130, 70, 110, 70, 110, 130, 70, 110],
});

async function getData(type = 'day') {
  const typeMap = {
    day: 0,
    week: 1,
    month: 2,
  };
  const data = {
    type: typeMap[type],
  };
  const res = await icc_datas.getData('getParkSurvey', data, 5 * 60 * 1000);
  console.log(res);
  const xData = res.carInoutTrend.map((item) => item.dates);
  oneData.value = {
    xData,
    yData: res.carInoutTrend.map((item) => item.inFlow),
  };
  twoData.value = {
    xData,
    yData: res.carInoutTrend.map((item) => item.outFlow),
  };
}

onMounted(() => {
  getData();
});
</script>
<template>
  <ModuleBox title="车流量统计" height="600px" width="100%">
    <ChartDoubleBar :one-data="oneData" :two-data="twoData" class="parkIncome-container" />
  </ModuleBox>
</template>
<style lang="scss" scoped>
.parkIncome-container {
  pointer-events: none;
  //display: flex;
  margin-top: 63px;
  position: relative;
}
</style>
