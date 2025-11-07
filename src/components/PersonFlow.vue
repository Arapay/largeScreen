<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartDoubleBar from '@/components/services/ChartDoubleBar.vue';
export default {
  name: 'PersonFlow',
  components: { ModuleBox, ChartDoubleBar },
  props: {
    inData: {
      type: Object,
      default: () => ({
        xData: [],
        yData: [],
      }),
    },
    outData: {
      type: Object,
      default: () => ({
        xData: [],
        yData: [],
      }),
    },
  },
};
</script>
<template>
  <ModuleBox title="人员流动" width="100%" height="560px">
    <div class="parking-container">
      <ChartDoubleBar ref="chart" :one-data="inData" :two-data="outData" :style="{ width: '100%', height: '450px' }" />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.parking-container {
  pointer-events: auto;
  //display: flex;
  margin-top: 80px;
}
</style>
