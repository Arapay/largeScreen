<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import MarshalInfo from '@/components/services/MarshalInfo.vue';

export default {
  name: 'FireMarshal',
  components: {
    ModuleBox,
    MarshalInfo,
  },
  props: {},
  data() {
    return {};
  },
};
</script>
<template>
  <ModuleBox title="消防负责人" width="100%" height="500px">
    <div class="Marshal-info">
      <div class="info-wrap">
        <MarshalInfo />
        <MarshalInfo />
      </div>
      <div class="info-wrap">
        <MarshalInfo />
        <MarshalInfo />
      </div>
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.Marshal-info {
  pointer-events: none;
  //display: flex;
  margin-top: 25px;
  //margin-bottom: 80px;
  position: relative;

  .info-wrap {
    display: flex;
    justify-content: space-between;
    margin-bottom: 11px;
  }
}
</style>
