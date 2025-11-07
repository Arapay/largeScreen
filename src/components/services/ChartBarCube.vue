<template>
  <div ref="charBarWrap" class="chart-wrap" />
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
      default: '场次',
    },
  },
  data() {
    return {
      myBarChart: null,
      option: {},
      MAX: [90, 90, 90, 90],
      VALUE: [42, 62, 45, 60],
    };
  },
  mounted() {
    this.myBarChart = echarts.init(this.$refs['charBarWrap']);
    this.renderEchart();
  },
  methods: {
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
          left: '0%',
          right: '0%',
          bottom: '20%',
          top: '10%',
          containLabel: true,
        },

        xAxis: [
          {
            type: 'category',
            data: ['老年', '中年', '青年', '少年'],
            axisLine: {
              show: false,
            },
            offset: 0,
            axisTick: {
              show: true,
            },
            axisLabel: {
              show: true,
              margin: 30,
              color: '#fff',
              fontSize: 28,
            },
          },
          {
            type: 'category',
            data: this.VALUE,
            axisLine: {
              show: false,
            },
            offset: 0,
            axisTick: {
              show: false,
            },
            axisLabel: {
              color: '#fff',
              show: true,
              fontSize: 28,
              formatter: function (value) {
                return value + '人'; // 将 x 轴文字转换为大写格式
              },
            },
          },
        ],
        yAxis: {
          type: 'value',
          axisLine: {
            show: false,
          },
          splitLine: {
            // 坐标轴背景虚线
            show: false, // 显示
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            show: false, // 显示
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
