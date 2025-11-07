<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import EntranceBlock from '@/components/services/EntranceBlock.vue';

export default {
  name: 'EntranceStatistics',
  components: {
    ModuleBox,
    EntranceBlock,
  },
  props: {},
  data() {
    return {
      imgSrc1: new URL('@/assets/project/icon_19.png', import.meta.url).href,
      imgSrc2: new URL('@/assets/project/icon_20.png', import.meta.url).href,
    };
  },
};
</script>
<template>
  <ModuleBox title="门禁设备统计" height="300px">
    <div class="EnergyWarn-info">
      <EntranceBlock
        :key="200"
        :img-url="imgSrc1"
        name="门禁"
        style="width: 48%; background-image: linear-gradient(to top, rgba(14, 79, 124, 1), rgba(22, 76, 185, 0))"
      />
      <EntranceBlock
        :img-url="imgSrc2"
        name="车辆道闸"
        :num="20"
        style="width: 48%; background-image: linear-gradient(to top, rgba(14, 159, 195, 1), rgba(15, 207, 254, 0))"
      />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.EnergyWarn-info {
  pointer-events: none;
  margin-top: 37px;
  display: flex;
  width: 100%;
  justify-content: space-between;
}
</style>
