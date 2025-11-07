<script setup>
import PersonStructure from '@/components/PersonStructure.vue';
import PersonPosture from '@/components/PersonPosture.vue';
import InterDepart from '@/components/InterDepart.vue';
import TodayVisitor from '@/components/TodayVisitor.vue';
import PersonFlow from '@/components/PersonFlow.vue';

import useAppstore from '@/hooks/useAppstore.js';
import icc_datas from '@/data/icc_datas';
import dayjs from 'dayjs';
import { onMounted, reactive, ref } from 'vue';
const { isLandscape } = useAppstore();

const personFlowDatas = ref({
  inData: {
    xData: [],
    yData: [],
  },
  outData: {
    xData: [],
    yData: [],
  },
});
/**
 * 获取人员流量统计数据
 * @param {'1' | '2' | '3'} type 日期类型，分别代表：日、周、月
 * @returns
 */
async function getVisitorsData(v = 'day') {
  const data = {
    deptId: 1,
    startTime: '',
    endTime: '',
  };
  if (v === 'day') {
    data['type'] = '1';
    data['startTime'] = dayjs().format('YYYY-MM-DD') + ' 00:00:00';
    data['endTime'] = dayjs().format('YYYY-MM-DD') + ' 23:59:59';
  }
  if (v === 'week') {
    data['type'] = '2';
    data['startTime'] = dayjs().startOf('week').add(1, 'day').format('YYYY-MM-DD');
    data['endTime'] = dayjs().endOf('week').add(1, 'day').format('YYYY-MM-DD');
  }
  if (v === 'month') {
    data['type'] = '3';
    data['startTime'] = dayjs().format('YYYY-MM');
    data['endTime'] = dayjs().format('YYYY-MM');
  }
  const res = await icc_datas.getData('getGateInout', data, 5 * 60 * 1000);

  const { IN, OUT } = res;
  const xData = Object.keys(IN);
  personFlowDatas.value = {
    inData: {
      xData,
      yData: Object.values(IN),
    },
    outData: {
      xData,
      yData: Object.values(OUT),
    },
  };
}

onMounted(() => {
  getVisitorsData();
});
</script>

<template>
  <PageCont>
    <template #left>
      <PersonStructure :style="{ marginBottom: isLandscape ? '30px' : '0' }" />
      <PersonPosture v-if="isLandscape" style="margin-bottom: 60px" />
      <PersonFlow :in-data="personFlowDatas.inData" :out-data="personFlowDatas.outData" />
    </template>
    <template v-if="!isLandscape" #middle>
      <PersonPosture />
      <InterDepart />
    </template>
    <template #right>
      <InterDepart v-if="isLandscape" style="margin-bottom: 80px" />
      <TodayVisitor />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
