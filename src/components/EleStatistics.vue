<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartBasicBar from '@/components/services/ChartBasicBar.vue';

export default {
  name: 'EleStatistics',
  components: {
    ModuleBox,
    ChartBasicBar,
  },
  props: {},
  data() {
    return {
      timeConfig: {
        xData: Array.from({ length: 12 }, (_, i) => i + 1),
        yData: [120, 200, 150, 80, 70, 101, 130, 25, 14, 27, 25, 23, 21, 15], // elecData: [120, 200, 150, 80, 70, 110, 130],
      },
    };
  },
};
</script>
<template>
  <ModuleBox title="企业用电统计" width="100%" height="570px">
    <div class="EleStatistics-info">
      <ChartBasicBar :cate-data="timeConfig" :item-color="['#1BD797', '#67CBFF']" :styles="{ width: '100%' }" />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.EleStatistics-info {
  height: 100%;
  pointer-events: none;
  //display: flex;
  margin-top: 80px;
  //margin-bottom: 30px;
  position: relative;
}
</style>
