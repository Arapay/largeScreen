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
  name: 'BasicBar',
  props: {
    itemColor: {
      type: Array,
      default: () => {
        return ['#67CBFF'];
      },
    },
    nameText: {
      type: String,
      default: '(h)',
    },
    cateData: {
      type: Object,
      default() {
        return {
          xData: [],
          yData: [],
        };
      },
    },
    styles: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      myBarChart: null,
      list: [],
    };
  },
  watch: {
    cateData: {
      handler(newVal) {
        // 如果获取到数据改变，重新绘制图表
        this.renderEchart();
      },
      deep: true,
    },
  },
  mounted() {
    this.myBarChart = echarts.init(this.$refs['charWrap']);
    this.createColorList();
    this.renderEchart();
    window.addEventListener('resize', this.resize);
    this.resize();
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resize);
  },
  methods: {
    resize() {
      setTimeout(() => {
        this.myBarChart.resize();
      }, 500);
    },
    createColorList() {
      // console.log(this.itemColor)
      const list = this.itemColor.map((item, index) => {
        return { offset: index, color: item };
      });
      if (list.length == 1) {
        list.push({ offset: 1, color: this.itemColor[0] });
      }
      // console.log(list)
      this.list = list;
    },
    createOption: function () {
      const option = {
        xAxis: {
          type: 'category',
          axisTick: {
            show: false,
          },
          boundaryGap: [100, 0],
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 24,
            padding: [1, 38, 0, 0], // 横坐标轴文字块的内边距,上右下左
          },
          min: 0,
          axisLine: {
            // 箭头
            symbol: ['none', 'triangle'], // 只在末端显示箭头
            symbolOffset: 0, // 偏移距离
            symbolSize: [17.9, 16.1], // 箭头宽高
            lineStyle: {
              // x轴轴线样式
              shadowOffsetX: 0, // 利用阴影进行反向延长
              shadowColor: '#23598a', // 设置阴影的颜色
              color: '#16639F', // 坐标轴颜色
              width: 4,
            },
          },
          data: this.cateData.xData,
        },
        grid: {
          left: '2%',
          right: '2%',
          bottom: '5%',
          // top: '6%',
          containLabel: true,
        },
        yAxis: {
          type: 'value',
          name: this.nameText,
          // nameLocation: 'center',
          nameTextStyle: {
            fontSize: 24,
            color: 'rgba(255, 255, 255, 0.8)',
            padding: [0, 75, 0, 0],
          },
          splitLine: {
            // 坐标轴背景虚线
            show: true, // 显示
            lineStyle: {
              // 坐标轴背景线
              type: 'dashed', // 虚线
              color: 'rgba(255, 255, 255, 0.2)',
              width: 2,
            },
          },
          axisLine: {
            show: true,
            symbol: ['none', 'triangle'],
            symbolSize: [10, 15],
            symbolOffset: 30,
            lineStyle: {
              shadowOffsetY: -30,
              shadowColor: '#16639F',
              width: 4,
              color: '#16639F',
            },
          },
          axisTick: false, // 隐藏刻度代码
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 24,
            padding: [1, 1, 1, 1],
          },
        },
        series: [
          {
            data: this.cateData.yData,
            type: 'bar',
            barWidth: '35%',
            barGap: '10%',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, this.list),
              // {
              //   // 线性渐变，前四个参数分别是 x0, y0, x2, y2, 范围从 0 - 1，相当于在图形包围盒中的百分比
              //   type: 'linear',
              //   x: 1,
              //   y: 0,
              //   x2: 0,
              //   y2: 0,
              //   colorStops: this.list[1]
              // }
            },
          },
          {
            data: [120, 200, 150, 80, 70, 110, 130, 70, 110, 130, 70, 110],
            type: 'bar',
            barWidth: '49%',
            itemStyle: {
              color: 'transparent', // 设置柱子颜色
            },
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
  height: 400px;
  pointer-events: initial !important;
}
</style>
