<script setup>
import { onMounted, ref } from 'vue';
import dayjs from 'dayjs';

import BasicInfo from '@/components/BasicInfo.vue';
import CarStatistics from '@/components/CarStatistics.vue';
import EnergyStatistics from '@/components/EnergyStatistics.vue';
import WarnList from '@/components/libs/Warn';
import AssetState from '@/components/AssetState.vue';
import AssetStatistics from '@/components/AssetStatistics.vue';

import useAppstore from '@/hooks/useAppstore.js';
import icc_datas from '@/data/icc_datas';

const { isLandscape } = useAppstore();

// mock数据
import { mockAlertList } from './mockdata';

// 告警列表
const alertList = ref(mockAlertList);

const parkData = ref({
  current: 0,
  total: 0,
  surplus: 0,
  used: 0,
});

// 获取园区人车数据
async function getParkDatas() {
  // 获取人数数据 缓存5分钟
  const visitorData = await icc_datas.getData(
    'getVisitorCount',
    {
      comeVisit_startTime: dayjs().format('YYYY-MM-DD 00:00:00'),
      comeVisit_endTime: dayjs().format('YYYY-MM-DD 23:59:00'),
    },
    5 * 60 * 1000,
  );

  parkData.value.current = visitorData.nowVisitorCount;

  // 获取停车数据 缓存5分钟
  const parkDataRes = await icc_datas.getData('getParkinglotStat', null, 5 * 60 * 1000);

  const { idleLot, totalLot } = parkDataRes;
  parkData.value = Object.assign(parkData.value, {
    total: totalLot,
    surplus: idleLot,
    used: totalLot - idleLot,
  });
}

onMounted(() => {
  getParkDatas();
});
</script>

<template>
  <PageCont>
    <template #left>
      <BasicInfo />
      <CarStatistics :data="parkData" :style="{ marginBottom: isLandscape ? '60px' : '0' }" />
      <WarnList v-if="isLandscape" title="安防告警" :alert-list="alertList" :show-info-num="4" />
    </template>
    <template v-if="!isLandscape" #middle>
      <EnergyStatistics />
      <WarnList title="安防告警" :alert-list="alertList" :show-info-num="3" />
    </template>
    <template #right>
      <EnergyStatistics v-if="isLandscape" :style="{ marginBottom: isLandscape ? '40px' : '0' }" />
      <AssetStatistics :style="{ marginBottom: isLandscape ? '80px' : '0' }" />
      <AssetState />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
