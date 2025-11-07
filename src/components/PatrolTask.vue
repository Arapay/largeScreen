<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartPieMetting from '@/components/services/ChartPieMetting.vue';
export default {
  name: 'PersonFlow',
  components: { ModuleBox, ChartPieMetting },
  data() {
    return {
      text: '总任务',
      onename: '已完成',
      twoname: '未完成',
    };
  },
};
</script>
<template>
  <ModuleBox title="近一周巡查任务统计" width="100%" height="560px">
    <div class="parking-container">
      <ChartPieMetting :total="120" :used="52" :text="text" :onename="onename" :twoname="twoname" />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.parking-container {
  pointer-events: auto;
  //display: flex;
  margin-top: 30px;
}
</style>
