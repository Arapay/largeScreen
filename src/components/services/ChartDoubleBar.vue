<template>
  <div ref="charWrap" class="chart-wrap" />
</template>

<script>
import { LegendComponent } from 'echarts/components';

// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';
// 引入条状图，图表后缀都为 Chart
import { BarChart } from 'echarts/charts';
import 'echarts/lib/component/grid';
echarts.use([CanvasRenderer, BarChart, LegendComponent]);

// 样式从引入组件处传递
// 数据从store中获取
export default {
  name: 'BasicBar',
  props: {
    nameText: {
      type: String,
      default: '(人次)',
    },
    oneData: {
      type: Object,
      default() {
        return {
          xData: [],
          yData: [],
        };
      },
    },
    twoData: {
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
    oneData: {
      handler(newVal) {
        // 如果获取到数据改变，重新绘制图表
        this.renderEchart();
      },
      deep: true,
    },
    twoData: {
      handler(newVal) {
        // 如果获取到数据改变，重新绘制图表
        this.renderEchart();
      },
      deep: true,
    },
  },
  mounted() {
    this.myBarChart = echarts.init(this.$refs['charWrap']);
    this.renderEchart();

    window.addEventListener('resize', this.resize);
    setTimeout(() => {
      this.myBarChart.resize();
    }, 500);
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
    createOption: function () {
      const option = {
        legend: [
          {
            data: ['进'],
            right: 180,
            itemWidth: 30, // 设置图例标签的宽度为 30 像素
            itemHeight: 30, // 设置图例标签的高度为 20 像素
            itemGap: 10, // 设置图例文字和标记之间的间隔
            textStyle: {
              textAlign: 'left', // 将文字设置为右对齐
              color: '#fff',
              fontSize: '24px',
              fontWeight: '300',
            }, // 设置标签文字颜色
          },
          {
            data: ['出'],
            right: 60,
            itemWidth: 30, // 设置图例标签的宽度为 30 像素
            itemHeight: 30, // 设置图例标签的高度为 20 像素
            itemGap: 10, // 设置图例文字和标记之间的间隔
            textStyle: {
              textAlign: 'left', // 将文字设置为右对齐
              color: '#fff',
              fontSize: '24px',
              fontWeight: '300',
            }, // 设置标签文字颜色
          },
        ],
        xAxis: {
          type: 'category',
          axisTick: {
            show: false,
          },
          boundaryGap: [100, 0],
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 24,
            padding: [1, 35, 0, 0], // 横坐标轴文字块的内边距,上右下左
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
          data: this.oneData.xData,
        },
        grid: {
          left: '3%',
          right: '3%',
          bottom: '10%',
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
            name: '进',
            data: this.oneData.yData,
            type: 'bar',
            barWidth: '40%',
            itemStyle: {
              color: {
                type: 'linear',
                colorStops: [
                  {
                    offset: 0,
                    color: '#32A0FF', // 渐变起始颜色
                  },
                  {
                    offset: 1,
                    color: '#67B6FF', // 渐变终止颜色
                  },
                ],
              },
            },
          },
          {
            name: '出',
            data: this.twoData.yData,
            type: 'bar',
            barWidth: '40%',
            itemStyle: {
              color: {
                type: 'linear',
                colorStops: [
                  {
                    offset: 0,
                    color: '#67CBFF', // 渐变起始颜色
                  },
                  {
                    offset: 1,
                    color: '#1BD797', // 渐变终止颜色
                  },
                ],
              },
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
  height: 420px;
  pointer-events: initial !important;
}
</style>
