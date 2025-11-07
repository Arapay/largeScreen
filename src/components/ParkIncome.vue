<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartLineEq from '@/components/services/ChartLineEq.vue';
export default {
  name: 'ParkIncome',
  components: { ModuleBox, ChartLineEq },
  data() {
    return {
      e_yAxis: '(t)',
      water_yAxis: '(kwh)',
      height: 360,
      parkdate: {
        category: Array.from({ length: 12 }, (_, i) => i + 1),
        data: {
          车位收入统计: [
            11.3, 10.5, 11.1, 10.6, 10.7, 10.6, 11.2, 11.2, 11.4, 11.3, 11.0, 11.4, 10.7, 11.0, 11.0, 10.8, 11.1, 11.1,
            11.2, 10.9, 10.6, 10.5, 11.4, 11.3,
          ],
        },
      },
      add: 1,
    };
  },
  computed: {
    totalHeight() {
      const { height } = this;
      return `${height + 117}'px'`;
    },
    chartHeight() {
      const { height } = this;
      return { width: '100%', height: height + 'px' };
    },
  },
  mounted() {},
  methods: {},
};
</script>

<template>
  <ModuleBox title="停车位收入统计" height="600px" width="100%">
    <ChartLineEq :data-config="parkdate" class="parkIncome-container" />
  </ModuleBox>
</template>
<style lang="scss" scoped>
.parkIncome-container {
  pointer-events: none;
  //display: flex;
  margin-top: 63px;
  margin-bottom: 80px;
  position: relative;
}
</style>
