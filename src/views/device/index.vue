<script setup>
import dayjs from 'dayjs';
import { useAppStore } from '@/store/appStore';
import CoreDeviceStatistics from '@/components/CoreDeviceStatistics.vue';
import BuildingControl from '@/components/BuildingControl.vue';
import WarnList from '@/components/libs/Warn';
import DeviceTrends from '@/components/DeviceTrends.vue';
import WorkOrder from '@/components/WorkOrder.vue';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();

const alertList = {
  critical: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'critical',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'critical',
    },
    {
      guid: 3,
      title: '入侵告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '2F内部控制室有授权人员进入',
      position: '2F',
      status: 'critical',
    },
    {
      guid: 4,
      title: '空气质量低',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '1F空气中PM2.5指数过高',
      position: '1F',
      status: 'critical',
    },
  ],
  important: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'important',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'important',
    },
  ],
  normal: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'normal',
    },
  ],
  notice: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'notice',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'notice',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'notice',
    },
  ],
};
</script>

<template>
  <PageCont>
    <template #left>
      <CoreDeviceStatistics :style="{ marginBottom: isLandscape ? '30px' : '0' }" />
      <BuildingControl />
      <WarnList v-if="isLandscape" title="设备告警" :alert-list="alertList" :show-info-num="3" />
    </template>
    <template v-if="!isLandscape" #middle>
      <WarnList title="设备告警" :alert-list="alertList" :show-info-num="3" />
      <DeviceTrends />
    </template>
    <template #right>
      <DeviceTrends v-if="isLandscape" style="margin-bottom: 60px" />
      <WorkOrder />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
