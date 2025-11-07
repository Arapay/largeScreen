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
      text: '人员总数',
      typeCount: {
        critical: {
          value: 70,
          name: '环保发电公司',
        },
        important: {
          value: 90,
          name: '碳中和公司',
        },
        normal: {
          value: 50,
          name: '财务公司',
        },
        notice: {
          value: 20,
          name: '皖能本部',
        },
      },
    };
  },
};
</script>
<template>
  <ModuleBox title="人员态势" height="560px">
    <div class="EnergyWarn-info">
      <AlertMulPie :sub-text="text" :alert-type-count="typeCount" />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.EnergyWarn-info {
  width: 100%;
  height: 100%;
  pointer-events: none;
  display: flex;
  //margin-top: 45px;
  justify-content: center;
  align-items: center;
  position: relative;
}
</style>
