<template>
  <ModuleBox title="人员识别统计">
    <div class="module-content">
      <ChartLineEq :y-config="{ name: '人次' }" :data-config="chartData" class="parkIncome-container" />
    </div>
  </ModuleBox>
</template>
<script setup>
import ModuleBox from './libs/ModuleBox.vue';
import { onMounted, ref } from 'vue';
import ChartLineEq from '@/components/services/ChartLineEq.vue';
import icc_datas from '@/data/icc_datas';
import dayjs from 'dayjs';
window.dayjs = dayjs;

const chartData = ref({
  category: [],
  data: {
    人员识别: [],
  },
});

async function getData(v = 'day') {
  const data = {
    groupId: 1,
    startTime: '',
    endTime: '',
  };
  if (v === 'day') {
    data['type'] = 1;
    data['startTime'] = dayjs().format('YYYY-MM-DD') + ' 00:00:00';
    data['endTime'] = dayjs().format('YYYY-MM-DD') + ' 23:59:59';
  }
  if (v === 'week') {
    data['type'] = 2;
    data['startTime'] = dayjs().startOf('week').add(1, 'day').format('YYYY-MM-DD') + ' 00:00:00';
    data['endTime'] = dayjs().endOf('week').add(1, 'day').format('YYYY-MM-DD') + ' 23:59:59';
  }
  if (v === 'month') {
    data['type'] = 3;
    data['startTime'] = dayjs().startOf('month').format('YYYY-MM-DD') + ' 00:00:00';
    data['endTime'] = dayjs().endOf('month').format('YYYY-MM-DD') + ' 23:59:59';
  }
  const res = await icc_datas.getData('getRecognition', data, 5 * 60 * 1000);

  chartData.value = {
    category: Object.keys(res),
    data: {
      人员识别: Object.values(res),
    },
  };
}

onMounted(() => {
  getData();
});
</script>
<style lang="scss" scoped>
.module-content {
  width: 100%;
  height: 100%;
  margin-top: 30px;
  pointer-events: none;
  display: flex;
  //margin-top: 45px;
  justify-content: center;
  align-items: center;
  .parkIncome-container {
    pointer-events: none;
    //display: flex;
    margin-top: 63px;
    margin-bottom: 80px;
    position: relative;
  }
}
</style>
