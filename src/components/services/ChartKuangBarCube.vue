<template>
  <div v-if="show" ref="charBarWrap" class="chart-wrap" />
</template>

<script>
import * as echarts from 'echarts/core';
import { GridComponent } from 'echarts/components';
import { CustomChart, BarChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([GridComponent, CustomChart, BarChart, CanvasRenderer]);
export default {
  name: 'ChartBarCube',
  props: {
    unit: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      myBarChart: null,
      show: true,
      option: {},
      MAX: [90, 90, 90, 90, 90, 90, 90],
      VALUE: [42, 62, 45, 60, 43, 62, 66],
    };
  },
  mounted() {
    this.myBarChart = echarts.init(this.$refs['charBarWrap']);
    this.renderEchart();
    window.addEventListener('resize', this.reSizeHandle);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.reSizeHandle);
  },
  methods: {
    reSizeHandle() {
      this.show = false;
      setTimeout(() => {
        this.show = true;
        this.$nextTick(() => {
          this.myBarChart = echarts.init(this.$refs['charBarWrap']);
          this.renderEchart();
        });
      }, 500);
    },
    createOption() {
      const _this = this;
      const CubeLeft = echarts.graphic.extendShape({
        shape: {
          x: 0,
          y: 0,
        },
        buildPath: function (ctx, shape) {
          const { xAxisPoint } = shape;
          const c0 = [shape.x, shape.y];
          const c1 = [shape.x - 20, shape.y - 10];
          const c2 = [xAxisPoint[0] - 20, xAxisPoint[1] - 10];
          const c3 = [xAxisPoint[0], xAxisPoint[1]];
          ctx.moveTo(c0[0], c0[1]).lineTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).closePath();
        },
      });
      const CubeRight = echarts.graphic.extendShape({
        shape: {
          x: 0,
          y: 0,
        },
        buildPath: function (ctx, shape) {
          const { xAxisPoint } = shape;
          const c1 = [shape.x, shape.y];
          const c2 = [xAxisPoint[0], xAxisPoint[1]];
          const c3 = [xAxisPoint[0] + 20, xAxisPoint[1] - 10];
          const c4 = [shape.x + 20, shape.y - 10];
          ctx.moveTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).lineTo(c4[0], c4[1]).closePath();
        },
      });
      const CubeTop = echarts.graphic.extendShape({
        shape: {
          x: 0,
          y: 0,
        },
        buildPath: function (ctx, shape) {
          const c1 = [shape.x, shape.y];
          const c2 = [shape.x + 20, shape.y - 10];
          const c3 = [shape.x + 1, shape.y - 20];
          const c4 = [shape.x - 20, shape.y - 10];
          ctx.moveTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).lineTo(c4[0], c4[1]).closePath();
        },
      });
      echarts.graphic.registerShape('CubeLeft', CubeLeft);
      echarts.graphic.registerShape('CubeRight', CubeRight);
      echarts.graphic.registerShape('CubeTop', CubeTop);
      const option = {
        // backgroundColor: 'rgba(10, 25, 49, 0.7)',
        grid: {
          left: '1%',
          right: '1%',
          bottom: '22%',
          top: '7%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: ['1月', '2月', '3月', '4月', '5月', '6月'],
          axisLine: {
            show: true,
            symbol: ['none', 'arrow'],
            symbolSize: [10, 15],
            symbolOffset: [0, 12],
            lineStyle: {
              width: 4,
              color: 'rgba(22, 99, 159, 1)',
            },
          },
          offset: 0,
          axisTick: {
            show: false,
            length: 20,
            alignWithLabel: true,
            lineStyle: {
              color: '#7DFFFD',
            },
          },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.65)',
            fontSize: 24,
          },
        },
        yAxis: {
          type: 'value',
          name: this.unit,
          nameTextStyle: {
            fontSize: 24,
            color: 'rgba(255, 255, 255, 0.65)',
            padding: [0, 75, 0, 0],
          },
          axisLine: {
            show: true,
            symbol: ['none', 'arrow'],
            symbolSize: [10, 15],
            symbolOffset: [0, 40],
            lineStyle: {
              shadowOffsetY: -30,
              shadowColor: 'rgba(22, 99, 159, 1)',
              width: 4,
              color: 'rgba(22, 99, 159, 1)',
            },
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
          axisTick: {
            show: false,
          },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.65)',
            fontSize: 24,
          },
          boundaryGap: ['20%', '20%'],
        },
        series: [
          {
            type: 'custom',
            renderItem: function (params, api) {
              const location = api.coord([api.value(0), api.value(1)]);
              return {
                type: 'group',
                children: [
                  {
                    type: 'CubeLeft',
                    shape: {
                      api,
                      xValue: api.value(0),
                      yValue: api.value(1),
                      x: location[0],
                      y: location[1],
                      xAxisPoint: api.coord([api.value(0), 0]),
                    },
                    style: {
                      fill: 'RGBA(31, 65, 109, 0.6)',
                      stroke: 'rgba(0,0,0,0.1)',
                    },
                  },
                  {
                    type: 'CubeRight',
                    shape: {
                      api,
                      xValue: api.value(0),
                      yValue: api.value(1),
                      x: location[0],
                      y: location[1],
                      xAxisPoint: api.coord([api.value(0), 0]),
                    },
                    style: {
                      fill: 'RGBA(31, 65, 109, 0.6)',
                      stroke: 'rgba(0,0,0,0.1)',
                    },
                  },
                  {
                    type: 'CubeTop',
                    shape: {
                      api,
                      xValue: api.value(0),
                      yValue: api.value(1),
                      x: location[0],
                      y: location[1],
                      xAxisPoint: api.coord([api.value(0), 0]),
                    },
                    style: {
                      fill: 'RGBA(31, 65, 109, 0.6)',
                      stroke: 'rgba(0,0,0,0.1)',
                    },
                  },
                ],
              };
            },
            data: this.MAX,
          },
          {
            type: 'custom',
            renderItem: (params, api) => {
              const location = api.coord([api.value(0), api.value(1)]);
              return {
                type: 'group',
                children: [
                  {
                    type: 'CubeLeft',
                    shape: {
                      api,
                      xValue: api.value(0),
                      yValue: api.value(1),
                      x: location[0],
                      y: location[1],
                      xAxisPoint: api.coord([api.value(0), 0]),
                    },
                    style: {
                      fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                          offset: 0,
                          color: 'rgba(21, 101, 203, 1)',
                        },
                        {
                          offset: 1,
                          color: 'rgba(86, 155, 231, 1)',
                        },
                      ]),
                    },
                  },
                  {
                    type: 'CubeRight',
                    shape: {
                      api,
                      xValue: api.value(0),
                      yValue: api.value(1),
                      x: location[0],
                      y: location[1],
                      xAxisPoint: api.coord([api.value(0), 0]),
                    },
                    style: {
                      fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                          offset: 0,
                          color: 'rgba(46, 125, 225, 1)',
                        },
                        {
                          offset: 1,
                          color: 'rgba(124, 184, 248, 1)',
                        },
                      ]),
                    },
                  },
                  {
                    type: 'CubeTop',
                    shape: {
                      api,
                      xValue: api.value(0),
                      yValue: api.value(1),
                      x: location[0],
                      y: location[1],
                      xAxisPoint: api.coord([api.value(0), 0]),
                    },
                    style: {
                      fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                          offset: 0,
                          color: 'rgba(45, 153, 243, 1)',
                        },
                        {
                          offset: 1,
                          color: 'rgba(44, 125, 225, 1)',
                        },
                      ]),
                    },
                  },
                ],
              };
            },
            data: this.VALUE,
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
  height: 600px;
}
</style>
