<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import AlertPie from '@/components/services/AlertPie.vue';

export default {
  name: 'EnergyWarn',
  components: {
    ModuleBox,
    AlertPie,
  },
  props: {},
  data() {
    return {};
  },
};
</script>
<template>
  <ModuleBox title="能耗告警统计" height="500px" style="margin-top:90px">
    <div class="EnergyWarn-info">
      <AlertPie />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.EnergyWarn-info {
  width: 100%;
  height: 100%;
  pointer-events: none;
  display: flex;
  // margin-top: 10px;
  justify-content: center;
  align-items: center;
  position: relative;
}
</style>
