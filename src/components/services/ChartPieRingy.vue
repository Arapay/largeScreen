<template>
  <div ref="charWrap" class="chart-wrap" />
</template>

<script>
// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';
// 引入条状图，图表后缀都为 Chart
import { PieChart } from 'echarts/charts';
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components';

echarts.use([CanvasRenderer, PieChart, TitleComponent, TooltipComponent, LegendComponent]);

export default {
  name: 'Ringy',
  props: {
    total: {
      type: Number,
      default: 100,
    },
    used: {
      type: Number,
      default: 100,
    },
  },
  data() {
    return {
      myBarChart: null,
    };
  },
  watch: {
    total(nv) {
      this.renderEchart();
    },
    used(nv) {
      this.renderEchart();
    },
  },
  mounted() {
    this.myBarChart = echarts.init(this.$refs['charWrap']);
    this.renderEchart();
  },
  methods: {
    createOption() {
      const { total, used } = this;
      const option = {
        title: {
          text: total,
          textAlign: 'center',
          subtext: '停车位总数',
          top: '50%',
          left: '50%',
          textStyle: {
            color: '#6ECCFC',
            fontSize: 40,
            fontWeight: 600,
          },
          subtextStyle: {
            color: '#6ECCFC',
            fontSize: 24,
            fontWeight: 400,
          },
        },
        color: ['rgba(103, 182, 255, 1)', 'rgba(40, 212, 174, 1)'].reverse(),
        tooltip: {
          show: false,
          trigger: 'item',
        },
        legend: {
          top: '0',
          position: 'center',
          itemWidth: 16,
          itemHeight: 16,
          itemGap: 28,
          icon: 'circle',
          textStyle: {
            color: 'rgba(255,255,255,0.65)',
            fontSize: 24,
            padding: [0, 0, 0, 10],
          },
        },
        series: [
          {
            type: 'pie',
            radius: [0, '58%'],
            center: ['50%', '60%'],
            stillShowZeroSum: true,
            showEmptyCircle: true,
            emptyCircleStyle: {
              color: 'rgba(49, 89, 226, 0.14)',
              borderColor: '#3159E2',
              borderType: 'solid',
              borderWidth: 2,
            },
            itemStyle: {
              color: 'rgba(49, 89, 226, 0.14)',
              borderColor: '#3159E2',
              borderType: 'solid',
            },
            data: [
              { value: 0 }, // 没有数据也不展示emptyCircle？？？不知道为什么
            ],
          },
          {
            type: 'pie',
            radius: ['64%', '76%'],
            center: ['50%', '60%'],
            avoidLabelOverlap: false,
            startAngle: 0,
            // itemStyle: {
            //   borderRadius: 0,
            //   borderColor: '#010132',
            //   borderWidth: 10
            // },
            label: {
              show: false,
              position: 'center',
            },
            emphasis: {
              label: {
                show: true,
                fontSize: '40',
                fontWeight: 'bold',
              },
            },
            labelLine: {
              show: false,
            },
            data: [
              { value: used, name: '已用车位' },
              {
                value: total * 0.02,
                name: '',
                itemStyle: {
                  label: {
                    show: false,
                    position: 'center',
                  },
                  labelLine: {
                    show: false,
                  },
                  color: 'rgba(0, 0, 0, 0)',
                  borderColor: 'rgba(0, 0, 0, 0)',
                  borderWidth: 0,
                },
              },
              { value: total - used, name: '剩余车位' },
              {
                value: total * 0.02,
                name: '',
                itemStyle: {
                  label: {
                    show: false,
                  },
                  labelLine: {
                    show: false,
                  },
                  color: 'rgba(0, 0, 0, 0)',
                  borderColor: 'rgba(0, 0, 0, 0)',
                  borderWidth: 0,
                },
              },
            ],
          },
        ],
      };
      return option;
    },
    renderEchart() {
      const option = this.createOption();
      this.myBarChart.setOption(option);
    },
  },
};
</script>

<style lang="scss" scoped>
.chart-wrap {
  height: 400px;
  width: 100%;
}
</style>
