<script setup>
import { useAppStore } from '@/store/appStore';
import BasicInfo from '@/components/BasicInfo.vue';
import GatePakingSpace from '@/components/GatePakingSpace.vue';
import EntryDetail from '@/components/EntryDetail.vue';
import ParkTime from '@/components/ParkTime.vue';
import ParkIncome from '@/components/ParkIncome.vue';
import TrafficFlow from '@/components/TrafficFlow.vue';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();
</script>

<template>
  <PageCont>
    <template #left>
      <GatePakingSpace :style="{ marginBottom: isLandscape ? '40px' : '0' }" />
      <ParkTime />
      <ParkIncome v-if="isLandscape" />
    </template>
    <template v-if="!isLandscape" #middle>
      <ParkIncome />
      <TrafficFlow />
    </template>
    <template #right>
      <TrafficFlow v-if="isLandscape" />
      <EntryDetail />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
