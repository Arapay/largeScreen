<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartKuangBarCube from '@/components/services/ChartKuangBarCube.vue';

export default {
  name: 'PersonPosture',
  components: {},
  props: {
    name: {
      type: String,
      default: '门禁',
    },
    num: {
      type: Number,
      default: 200,
    },
    imgUrl: {
      type: String,
      default: new URL('@/assets/project/icon_19.png', import.meta.url).href,
    },
  },
  data() {
    return {};
  },
};
</script>
<template>
  <div class="EnergyWarn-info">
    <div>
      <img :src="imgUrl" />
    </div>
    <div>
      <p>{{ name }}</p>
      <p>{{ num }}</p>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.EnergyWarn-info {
  width: 100%;
  height: 154px;
  pointer-events: auto;
  padding: 35px;
  border: 2px #67b6ff solid;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  p {
    font-size: 24px;
    font-weight: 300px;
    &:last-child {
      margin-top: 20px;
      font-size: 32px;
      font-weight: 400px;
    }
  }
}
</style>
