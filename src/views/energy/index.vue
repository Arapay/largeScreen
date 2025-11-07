<script setup>
import { useAppStore } from '@/store/appStore';
import UseAgeTotal from '@/components/UseAgeTotal.vue';
import EnergyWater from '@/components/EnergyWater.vue';
import EnergyElectron from '@/components/EnergyElectron.vue';

import EquipmentStatus from '@/components/EquipmentStatus.vue';
import EnergyWarn from '@/components/EnergyWarn.vue';
import WaterStatistics from '@/components/WaterStatistics.vue';
import EleStatistics from '@/components/EleStatistics.vue';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();
</script>

<template>
  <PageCont>
    <template #left>
      <UseAgeTotal />
      <EnergyWater :style="{ marginBottom: isLandscape ? '20px' : '0' }" />
      <EnergyElectron :style="{ marginBottom: isLandscape ? '20px' : '0' }" />
      <EnergyWarn v-if="isLandscape" />
    </template>
    <template v-if="!isLandscape" #middle>
      <EnergyWarn />
      <EquipmentStatus />
    </template>
    <template #right>
      <EquipmentStatus v-if="isLandscape" style="margin-bottom: 40px" />
      <WaterStatistics :style="{ marginBottom: isLandscape ? '40px' : '0' }" />
      <EleStatistics />
    </template>
  </PageCont>
</template>

<style lang="scss" scoped></style>
