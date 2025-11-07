<script setup>
import EntranceStatistics from '@/components/EntranceStatistics.vue';
import MonitorStatistic from '@/components/MonitarStatistic.vue';
import CustomMonitor from '@/components/CustomMonitor.vue';
import PatrolTask from '@/components/PatrolTask.vue';
import PatrolList from '@/components/PatrolList.vue';
import { onMounted, inject } from 'vue';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();

const statisticList = [
  { value: 10, name: '正常数量' },
  { value: 2, name: '离线数量' },
  { value: 1, name: '异常数量' },
];

const test1 = inject('$bus');
onMounted(() => {
  console.log('---', test1);
});
</script>

<template>
  <PageCont>
    <template #left>
      <MonitorStatistic :list="statisticList" />
      <EntranceStatistics :style="{ marginBottom: isLandscape ? '80px' : '0' }" />
      <CustomMonitor v-if="isLandscape" name="security-video-config" />
    </template>
    <template v-if="!isLandscape" #middle>
      <CustomMonitor name="security-video-config" />
      <PatrolTask />
    </template>
    <template #right>
      <PatrolTask v-if="isLandscape" style="margin-bottom: 40px" />
      <PatrolList />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
