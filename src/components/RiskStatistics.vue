<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartLiquidfill from '@/components/services/ChartLiquidfill.vue';

export default {
  name: 'RiskStatistics',
  components: {
    ModuleBox,
    ChartLiquidfill,
  },
  props: {},
  data() {
    return {
      height: '238px',
      width: '238px',
    };
  },
};
</script>
<template>
  <ModuleBox title="消防告警隐患统计" width="100%" height="558px">
    <div class="RiskStatistics-contain">
      <ChartLiquidfill class="Statistics-info" />
      <ChartLiquidfill class="Statistics-info" />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.RiskStatistics-contain {
  pointer-events: none;
  //display: flex;
  margin-top: 41px;
  //margin-bottom: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .Statistics-info {
    width: 50%;
    margin-bottom: 11px;
  }
}
</style>
