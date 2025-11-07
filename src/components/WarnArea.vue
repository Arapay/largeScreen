<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import AlertMulPie from '@/components/services/AlertMulPie.vue';

export default {
  name: 'PersonPosture',
  components: {
    ModuleBox,
    AlertMulPie,
  },
  props: {},
  data() {
    return {
      text: '告警总数',
      typeCount: {
        critical: {
          value: 40,
          name: '大厅',
        },
        important: {
          value: 10,
          name: '食堂',
        },
        normal: {
          value: 20,
          name: '停车场',
        },
        notice: {
          value: 30,
          name: '办公室',
        },
      },
    };
  },
};
</script>
<template>
  <ModuleBox title="告警区域统计" height="560px">
    <div class="EnergyWarn-info">
      <!-- <AlertMulPie :sub-text="text" :alert-type-count="typeCount" /> -->
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.EnergyWarn-info {
  width: 100%;
  height: 100%;
  pointer-events: initial ;
  display: flex;
  //margin-top: 45px;
  justify-content: center;
  align-items: center;
  position: relative;
}
</style>
