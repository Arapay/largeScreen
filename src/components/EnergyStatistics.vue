<template>
  <ModuleBox title="今日能耗统计" width="100%" height="570px">
    <div style="padding-bottom: 38px">
      <div class="info-totle">
        <p>
          耗电 &nbsp; <span>{{ sumElec }} kwh</span>
        </p>
        <p>
          耗水 &nbsp; <span>{{ sumWater }} t</span>
        </p>
      </div>
      <Line-charts :data-config="todayEnergyTrend" />
    </div>
  </ModuleBox>
</template>
<script setup>
import ModuleBox from './libs/ModuleBox.vue';
import LineCharts from './libs/LineCharts.vue';
import { ref, onMounted, watch } from 'vue';
import { getEnergyDataByBuildId } from '@/api/energy.js';
const todayEnergyTrend = ref({
  category: [
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
    '21',
    '22',
    '23',
  ],
  data: {
    elec: [
      11.3, 10.5, 11.1, 10.6, 10.7, 10.6, 11.2, 11.2, 11.4, 11.3, 11.0, 11.4, 10.7, 11.0, 11.0, 10.8, 11.1, 11.1, 11.2,
      10.9, 10.6, 10.5, 11.4, 11.3,
    ],
    water: [
      0.3, 0.4, 0.4, 0.6, 0.3, 0.4, 1.0, 0.3, 0.7, 0.5, 0.6, 1.0, 0.6, 0.4, 0.4, 0.6, 0.6, 0.9, 1.2, 1.1, 1.2, 0.9, 0.4,
      0.9,
    ],
  },
});
const sumWater = ref(0);
const sumElec = ref(0);
// watch(
//   () => todayEnergyTrend,
//   (nv, ov) => {
//     console.log(nv.value.data.water);
//   },
// );
onMounted(async () => {
  todayEnergyTrend.value.data = {};
  getElecWaterData();
  getElecData();
});
async function getElecWaterData() {
  const params = {
    timeType: 'hour',
    energyType: 'WATER',
    buildId: 'ef6d4b1316684673ae110f87fcb506ae',
    startDate: '00:00',
    endDate: '24:00',
  };
  const resData = await getEnergyDataByBuildId(params);
  if (resData.status === '1') {
    const { data } = resData;
    todayEnergyTrend.value.data.water = data?.['yAlis'];
    const arr = todayEnergyTrend.value.data.water;
    sumWater.value = Math.floor(arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0));
  }
}
async function getElecData() {
  const params = {
    timeType: 'hour',
    energyType: 'ELEC',
    buildId: 'ef6d4b1316684673ae110f87fcb506ae',
    startDate: '00:00',
    endDate: '24:00',
  };
  const resData = await getEnergyDataByBuildId(params);
  if (resData.status === '1') {
    const { data } = resData;
    todayEnergyTrend.value.data.elec = data?.['yAlis'];
    const arr = todayEnergyTrend.value.data.elec;
    sumElec.value = Math.floor(arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0));
  }
}
</script>
<style lang="scss" scoped>
.info-totle {
  margin-top: 29px;
  display: flex;
  padding-bottom: 20px;
  p {
    flex: 1;
    width: 0;
    height: 76px;
    padding-left: 75px;
    background-repeat: no-repeat;
    background-position: 33px center;
    background-size: 24px;
    background-image: url(@/assets/project/icon_05.png);
    line-height: 76px;
    font-size: 28px;
    background-color: rgba(14, 72, 140, 0.2);
    span {
      color: #67b6ff;
    }
    &:first-child {
      background-image: url(@/assets/project/icon_04.png);
      margin-right: 12px;
      span {
        color: #28d4ae;
      }
    }
  }
}
</style>
