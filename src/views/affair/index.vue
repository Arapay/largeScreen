<script setup>
import { useAppStore } from '@/store/appStore';
// import WarnArea from '@/components/WarnArea.vue';
import WarnStatistics from '@/components/WarnStatistics.vue';
import WarnList from '@/components/libs/Warn';
import FireWarn from '@/components/FireWarn.vue';
import FireAlert from './components/fire-alert';
import CreateOrder from './components/create-order';
import OrderInfo from './components/order-info';

import data from './data';
import useAppstore from '@/hooks/useAppstore.js';

const { isLandscape } = useAppstore();
const { alertList, firealertList, energyalertList } = data;
</script>

<template>
  <PageCont>
    <template #left>
      <WarnStatistics :style="{ marginBottom: isLandscape ? '40px' : '0' }" />
      <!-- <WarnArea :style="{ marginBottom: isLandscape ? '40px' : '0' }" /> -->
      <WarnList title="告警区域统计" :alert-list="alertList" :show-info-num="3" />
      <WarnList v-if="isLandscape" title="设备告警" :alert-list="alertList" :show-info-num="3" />
    </template>
    <template v-if="!isLandscape" #middle>
      <WarnList title="设备告警" :alert-list="alertList" :show-info-num="4" />
      <FireWarn />
    </template>
    <template #right>
      <FireWarn v-if="isLandscape" style="margin-bottom: 20px" />
      <WarnList
        title="安防告警"
        :alert-list="firealertList"
        :show-info-num="4"
        :style="{ marginBottom: isLandscape ? '40px' : '0' }"
      />
      <WarnList title="能耗告警" :alert-list="energyalertList" :show-info-num="3" />
    </template>
    <!-- <FireAlert /> -->
    <!-- <CreateOrder /> -->
    <!-- <OrderInfo /> -->
  </PageCont>
</template>

<style lang="scss" scoped></style>
