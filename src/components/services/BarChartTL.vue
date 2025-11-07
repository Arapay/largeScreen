<template>
  <div ref="charWrap" class="chart-wrap" />
</template>

<script>
// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';
// 引入条状图，图表后缀都为 Chart
import { BarChart } from 'echarts/charts';
import 'echarts/lib/component/grid';
echarts.use([CanvasRenderer, BarChart]);

// 样式从引入组件处传递
// 数据从store中获取
export default {
  name: 'BaseBarChart',
  props: {
    itemColor: {
      type: Object,
      default() {
        return {
          maxColor: 'rgba(103, 182, 255, 1)',
          minColor: 'rgba(103, 182, 255, 0)',
        };
      },
    },
    data: {
      type: Array,
      default() {
        return [];
      },
    },
    categoryData: {
      type: Array,
      default() {
        return [];
      },
    },
    unit: {
      type: String,
      default() {
        return '(t)';
      },
    },
  },
  data() {
    return {
      myBarChart: null,
    };
  },
  watch: {
    data(newVal) {
      // 如果获取到数据改变，重新绘制图表
      this.renderEchart();
    },
    categoryData(newVal) {
      // 如果获取到数据改变，重新绘制图表
      // this.renderEchart()
    },
  },
  created() {},
  mounted() {
    this.myBarChart = echarts.init(this.$refs['charWrap']);
    this.renderEchart();
  },
  methods: {
    createOption: function () {
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
          textStyle: {
            fontSize: 24,
          },
        },
        grid: {
          top: '2%',
          left: '2%',
          right: '2%',
          bottom: '2%',
          containLabel: true,
        },
        xAxis: {
          type: 'value',
          name: this.unit,
          nameLocation: 'start',
          nameGap: 30,
          nameTextStyle: {
            align: 'center',
            color: 'rgba(255,255,255,0.8)',
            verticalAlign: 'bottom',
            fontSize: 24,
          },
          position: 'top',
          axisLine: {
            show: true,
            symbol: ['none', 'arrow'],
            symbolSize: [10, 15],
            symbolOffset: [0, 8],
            lineStyle: {
              width: 4,
              color: '#4C8C9E',
            },
          },
          splitLine: {
            show: false,
          },
          axisLabel: {
            color: 'rgba(255,255,255,0.8)',
            interval:0,
            fontSize: 24,
            overflow:'break',
            padding:[0,0,0,-20]
          },
        },
        yAxis: {
          type: 'category',
          axisLine: {
            show: true,
            symbol: ['arrow', 'none'],
            symbolSize: [10, 15],
            symbolOffset: [-10, 0],
            lineStyle: {
              width: 7,
              color: '#4C8C9E',
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            interval: 0,
            rotate:-10,
            // margin:[15,20,15,15],
            color: 'rgba(255,255,255,0.8)',
            fontSize: 16,
          },
          data: this.categoryData,
        },
        series: [
          {
            type: 'bar',
            label:{
              offset: [-30,0]
          },
            labelLine: {
              show: false,
            },
            barWidth:'49%',
            barCategoryGap:'20%',
            barGap:'50%',
            itemStyle: {
              color: {
                // 线性渐变，前四个参数分别是 x0, y0, x2, y2, 范围从 0 - 1，相当于在图形包围盒中的百分比
                type: 'linear',
                x: 1,
                y: 0,
                x2: 0,
                y2: 0,
                colorStops: [
                  { offset: 0, color: this.itemColor.maxColor },
                  { offset: 1, color: this.itemColor.minColor },
                ],
              },
            },
            data: this.data,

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

<style scoped>
.chart-wrap {
  height: 300px;
  pointer-events: initial;
}
</style>
