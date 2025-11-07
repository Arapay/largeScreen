/** * 图表组件（百度 EChart） * @param {Array} options 数据集 * @param {String} width 图表插件宽度（默认：100%） *
@param {String} height 图表插件高度（默认：180px） * @param {Number} time 默认为空时只发起一次不定时回调，当 time
设置有参数的时候才发起定时回调 * * @return {Function} @callback 触发当前实例上的事件方法 * 调用示例：
<chart :dataConfig="dataConfig" width="100%" height="180px" time="3000" @callback="method"></chart>
**/

<script>
import { reactive, ref, shallowRef, h, watch, onMounted, nextTick, onBeforeUnmount } from 'vue';
import { chartsFormatter } from '@/utils/index';
// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入折线图表，图表后缀都为 Chart
import { LineChart } from 'echarts/charts';
// 引入提示框，标题，直角坐标系组件，组件后缀都为 Component
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, LineChart, CanvasRenderer, LegendComponent]);

export default {
  props: {
    lineWidth: {
      type: String,
      default: '100%',
    },
    lineHeight: {
      type: String,
      default: '400px',
    },
    time: {
      type: Number,
      default: 0,
    },
    styles: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 默认标签
    tag: {
      type: String,
      default: 'div',
    },
    dataConfig: {
      type: Object,
      default: () => {
        return {
          category: [],
          data: {},
        };
      },
    },
    yConfig: {
      type: Object,
      default: () => {
        return {
          name: 'h',
        };
      },
    },
    color: {
      type: Array,
      default: () => ['#16639F', '#67B6FF'],
    },
  },
  emits: ['callback'],
  setup(props, ctx) {
    const style = reactive({
      width: props.lineWidth,
      height: props.lineHeight,
      pointerEvents: 'initial',
    });

    const chartsContainer = ref();
    const options = ref();
    const myChart = shallowRef();

    watch(
      () => props.dataConfig,
      () => {
        initChart();
      },
      {
        deep: true,
      },
    );

    function initChart() {
      const series = Object.keys(props.dataConfig.data).map((key, index) => {
        return {
          name: key,
          yAxisIndex: 0,
          lineStyle: {
            color: props.color[index],
            width: 4,
          },
          type: 'line',
          smooth: true,
          areaStyle: {
            color: 'rgba(34, 123, 205, 0.1)',
          },
          data: props.dataConfig.data[key],
        };
      });
      options.value = {
        color: props.color,
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
          textStyle: {
            fontSize: 24,
          },
          formatter: function (params) {
            return chartsFormatter(params);
          },
        },

        xAxis: [
          {
            type: 'category',
            // boundaryGap: [100, 0],
            boundaryGap: false,
            axisLine: {
              // 箭头
              symbol: ['none', 'triangle'], // 只在末端显示箭头
              symbolOffset: 0, // 偏移距离
              symbolSize: [17.9, 16.1], // 箭头宽高
              lineStyle: {
                // x轴轴线样式
                shadowOffsetX: 0, // 利用阴影进行反向延长
                shadowColor: '#23598a', // 设置阴影的颜色
                color: '#227BCD', // 坐标轴颜色
                width: 4,
              },
            },
            axisLabel: {
              fontSize: 21.67,
              color: 'rgba(255, 255, 255, 0.8)',
              padding: [1, 15, 0, 15], // 横坐标轴文字块的内边距,上右下左
            },
            data: props.dataConfig.category,
          },
        ],
        grid: {
          left: '2%',
          right: '2%',
          bottom: '0%',
          containLabel: true,
        },
        yAxis: [
          {
            type: 'value',
            name: `(${props.yConfig.name})`,
            nameTextStyle: {
              fontSize: 21.67,
            },
            axisLine: {
              show: true,
              symbol: ['none', 'arrow'],
              symbolOffset: [0, 12],
              lineStyle: {
                color: '#227BCD',
                width: 4,
              },
            },
            axisLabel: {
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: 21.67,
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(255, 255, 255, 0.2)',
                type: 'dashed',
              },
            },
            position: 'left',
          },
        ],
        series,
      };
      myChart.value.setOption(options.value);
    }

    const timer = ref();

    function resize() {
      setTimeout(() => {
        myChart.value.resize();
      }, 500);
    }

    onMounted(() => {
      myChart.value = echarts.init(chartsContainer.value);
      initChart();
      window.addEventListener('resize', resize);
      resize();

      if (props.time) {
        timer.value = setInterval(() => {
          ctx.emit('callback');
        }, props.time);
      } else {
        ctx.emit('callback');
      }
    });
    // 销毁定时器
    onBeforeUnmount(() => {
      window.removeEventListener('resize', resize);
      clearInterval(timer.value);
    });

    return () => h(props.tag, { id: 'charts', ref: chartsContainer, style: { ...style, ...props.styles } });
  },
};
</script>
