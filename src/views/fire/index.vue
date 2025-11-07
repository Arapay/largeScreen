<script setup>
import FireEquipment from '@/components/FireEquipment.vue';
import FireMarshal from '@/components/FireMarshal.vue';
import FireMonitoring from '@/components/FireMonitoring.vue';
import FireWarn from '@/components/FireWarn.vue';
import FireTrendAnalysis from '@/components/FireTrendAnalysis.vue';
import RiskStatistics from '@/components/RiskStatistics.vue';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();
</script>

<template>
  <PageCont>
    <template #left>
      <FireEquipment :style="{ marginBottom: isLandscape ? '40px' : '0' }" />
      <FireMarshal :style="{ marginBottom: isLandscape ? '20px' : '0' }" />
      <FireMonitoring v-if="isLandscape" />
    </template>
    <template v-if="!isLandscape" #middle>
      <FireMonitoring />
      <FireWarn />
    </template>
    <template #right>
      <FireWarn v-if="isLandscape" style="margin-bottom: 40px" />
      <RiskStatistics />
      <FireTrendAnalysis />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
