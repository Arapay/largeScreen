<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ChartDoubleLineEq from '@/components/services/ChartDoubleLineEq.vue';

export default {
  name: 'FireTrendAnalysis',
  components: {
    ModuleBox,
    ChartDoubleLineEq,
  },
  props: {},
  data() {
    return {
      height: 400,
      parkdate: {
        category: ['6月19', '6月20', '6月21', '6月22', '6月23', '6月24', '6月25'],
        data: {
          warn: [
            11.3, 10.5, 11.1, 10.6, 10.7, 10.6, 11.2, 11.2, 11.4, 11.3, 11.0, 11.4, 10.7, 11.0, 11.0, 10.8, 11.1, 11.1,
            11.2, 10.9, 10.6, 10.5, 11.4, 11.3,
          ],
          risk: [
            10.3, 10.4, 10.4, 10.6, 10.3, 10.4, 1.0, 0.3, 0.7, 0.5, 0.6, 1.0, 0.6, 0.4, 0.4, 0.6, 0.6, 0.9, 1.2, 1.1,
            1.2, 0.9, 0.4, 0.9,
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
  <ModuleBox title="消防告警隐患趋势分析" width="100%" height="620px">
    <div class="FireTrendAnalysis-info">
      <ChartDoubleLineEq :data-config="parkdate" />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.FireTrendAnalysis-info {
  pointer-events: none;
  margin-top: 60px;
  position: relative;
}
</style>
