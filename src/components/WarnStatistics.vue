<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartKuangBarCube from '@/components/services/ChartKuangBarCube.vue';

export default {
  name: 'PersonPosture',
  components: {
    ModuleBox,
    ChartKuangBarCube,
  },
  props: {},
  data() {
    return {};
  },
};
</script>
<template>
  <ModuleBox title="告警统计" height="600px">
    <div class="EnergyWarn-info">
      <ChartKuangBarCube />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.EnergyWarn-info {
  //width: 100%;
  //height: 100%;
  pointer-events: none;
  margin-top: 35px;
}
</style>
