<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartPieRingy from '@/components/services/ChartPieRingy.vue';
import icc_datas from '@/data/icc_datas';
import { onMounted, ref } from 'vue';

const total = ref(20);
const used = ref(10);

async function getData() {
  const parkDataRes = await icc_datas.getData('getParkinglotStat', null, 5 * 60 * 1000);
  const { idleLot, totalLot } = parkDataRes;
  total.value = totalLot;
  used.value = totalLot - idleLot;
}

onMounted(() => {
  getData();
});
</script>
<template>
  <ModuleBox title="停车位" width="100%" height="600px">
    <div class="parking-container">
      <div class="char-pie-wrap">
        <ChartPieRingy :total="total" :used="used" />
      </div>
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.parking-container {
  pointer-events: auto;
  display: flex;
  width: 100%;
  margin-top: 63px;
  justify-content: space-between;
}
.char-pie-wrap {
  width: 100%;
}
.parking-info-wrap {
  margin-left: 40px;
  width: 70%;
  height: 103.4px;
}
</style>
