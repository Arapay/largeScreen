<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import FireWarnInfo from '@/components/services/FireWarnInfo.vue';

export default {
  name: 'FireWarn',
  components: {
    ModuleBox,
    FireWarnInfo,
  },
  props: {},
  data() {
    return {};
  },
};
</script>
<template>
  <ModuleBox title="消防告警" width="100%" height="570px">
    <div class="FireWarn-info">
      <FireWarnInfo />
      <FireWarnInfo />
      <FireWarnInfo />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.FireWarn-info {
  pointer-events: none;
  //display: flex;
  margin-top: 20px;
  //margin-bottom: 30px;
  position: relative;
}
</style>
