<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartBasicBar from '@/components/services/ChartBasicBar.vue';
export default {
  name: 'ParkTime',
  components: { ModuleBox, ChartBasicBar },
  data() {
    return {
      timeConfig: {
        xData: Array.from({ length: 12 }, (_, i) => i + 1),
        yData: [120, 200, 150, 80, 70, 101, 130, 25, 14, 27, 25, 23, 21, 15], // elecData: [120, 200, 150, 80, 70, 110, 130],
      },
      costConfig: {
        xData: Array.from({ length: 12 }, (_, i) => i + 1),
        yData: [120, 200, 150, 80, 70, 101, 130, 25, 14, 27, 25, 23, 21, 15], // elecData: [120, 200, 150, 80, 70, 110, 130],
      },
    };
  },
};
</script>
<template>
  <ModuleBox title="车辆平均停车时长" height="600px" width="100%">
    <ChartBasicBar
      class="parkTime-container"
      :cate-data="timeConfig"
      :item-color="['#67B6FF']"
      :styles="{ width: '100%' }"
    />
  </ModuleBox>
</template>

<style lang="scss" scoped>
.parkTime-container {
  pointer-events: none;
  //display: flex;
  margin-top: 63px;
  position: relative;
}
</style>
