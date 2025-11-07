<template>
  <ModuleBox title="监控设备统计">
    <div class="monitor-statistic-title">
      <div><img src="@/assets/images/camera.png" />摄像头总数</div>
      <div class="font-number">{{ totalCamera }}</div>
    </div>
    <Space :size="40">
      <div v-for="(item, index) in list" :key="item.name" class="space-item">
        <GaugePointer
          :id="`hx-gauge-${types[index]}`"
          :chart-style="{ width: '220px', height: '220px' }"
          :config="{
            series: [
              {
                title: {
                  color: 'rgba(255, 255, 255, 0.6)',
                },
                max: totalCamera,
                detail: {
                  color: '#fff',
                  fontSize: 36,
                },
                data: [item],
                splitLine: {
                  lineStyle: {
                    color: 'rgba(51, 222, 251, 0.5)',
                  },
                },
                itemStyle: {
                  color: colors[index],
                  width: 40,
                },
                pointer: {
                  itemStyle: {
                    color: 'rgba(51, 222, 251, 1)',
                  },
                },
                progress: {
                  show: true,
                  width: 35,
                },
              },
            ],
          }"
        />
      </div>
    </Space>
    <CrossBarCharts
      :item-color="eColor"
      :data-config="dataConfig"
      style="width: 100%; height: 300px; margin-bottom: 30px"
    />
  </ModuleBox>
</template>

<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import Space from '@/components/services/Space.vue';
import GaugePointer from '@/components/services/GaugePointer.vue';
import CrossBarCharts from '@/components/services/CrossBarCharts.vue';
import { computed } from 'vue';

const statisticProps = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});
const eColor = {
  maxColor: '#3A94EA',
  minColor: '#1DB4DF',
};
const dataConfig = [
  {
    name: '枪机',
    value: 28,
  },
  {
    name: '球形',
    value: 72,
  },
  {
    name: '半球形',
    value: 36,
  },
];
const types = ['online', 'offline', 'error'];
const colors = ['rgba(103, 182, 255, 1)', 'rgba(204, 204, 204, 1)', 'rgba(245, 93, 58, 1)'];
const totalCamera = computed(() => {
  return statisticProps.list.reduce((total, currentItem) => {
    return total + currentItem.value;
  }, 0);
});
</script>

<style lang="scss" scoped>
.monitor-statistic-title {
  color: $font-color;
  font-size: $size36;
  text-align: center;
  margin: 30px 0 20px;
  img {
    margin-right: 18px;
    vertical-align: -5px;
  }

  .font-number {
    font-size: 48px;
    // font-family: DIN;
    font-weight: bold;
    color: rgba(103, 182, 255, 1);
    margin-top: 15px;
  }
}
.hx-space-item {
  width: 100%;
}
</style>
