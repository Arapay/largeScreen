/** * 图表组件（百度 EChart） * @param {Array} options 数据集 * @param {String} width 图表插件宽度（默认：100%） *
@param {String} height 图表插件高度（默认：180px） * @param {Number} time 默认为空时只发起一次不定时回调，当 time
设置有参数的时候才发起定时回调 * * @return {Function} @callback 触发当前实例上的事件方法 * 调用示例：
<chart :dataConfig="dataConfig" width="100%" height="180px" time="3000" @callback="method"></chart>
**/

<script>
import { reactive, ref, shallowRef, h, watch, onMounted, nextTick, computed } from 'vue';

// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入折线图表，图表后缀都为 Chart
import { BarChart } from 'echarts/charts';
// 引入提示框，标题，直角坐标系组件，组件后缀都为 Component
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, BarChart, CanvasRenderer, LegendComponent]);

export default {
  props: {
    itemColor: {
      type: Object,
      default() {
        return {
          maxColor: '#008AFF',
          minColor: '#16639F',
        };
      },
    },
    unit: {
      type: String,
      default: '',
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
      // {text:'', subtext:'', data:[]}
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  emits: ['callback'],
  setup(props, ctx) {
    const style = reactive({
      width: '100%',
      height: '482px',
    });

    const dataOrdered = computed(() => {
      return [...props.dataConfig.data].sort((a, b) => a.value - b.value);
    });

    const xAxisData = computed(() => dataOrdered.value.map((item) => item.value));
    const yAxisData = computed(() => dataOrdered.value.map((item) => item.name));

    const chartsContainer = ref();
    const options = ref();
    const myChart = shallowRef();

    watch(
      () => props.dataConfig,
      () => {
        if (myChart.value) {
          init();
        }
      },
      {
        deep: true,
      },
    );

    function init() {
      options.value = {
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
          top: '3%',
          left: '3%',
          right: '3%',
          bottom: '3%',
          containLabel: true,
        },
        xAxis: {
          type: 'value',
          name: props.unit,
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
            symbolSize: [20, 15],
            symbolOffset: [0, 10],
            lineStyle: {
              width: 4,
              color: '#16639F',
            },
          },
          splitLine: {
            show: false,
          },
          axisLabel: {
            color: 'rgba(255,255,255,0.8)',
            fontSize: 24,
          },
        },
        yAxis: {
          type: 'category',
          axisLine: {
            show: true,
            symbol: ['arrow', 'none'],
            symbolSize: [20, 15],
            symbolOffset: [-10, 0],
            lineStyle: {
              width: 4,
              color: '#16639F',
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            interval: 0,
            margin: 15,
            color: 'rgba(255,255,255,0.8)',
            fontSize: 24,
          },
          data: yAxisData,
        },
        series: [
          {
            type: 'bar',
            labelLine: {
              show: false,
            },
            itemStyle: {
              color: {
                // 线性渐变，前四个参数分别是 x0, y0, x2, y2, 范围从 0 - 1，相当于在图形包围盒中的百分比
                type: 'linear',
                x: 1,
                y: 0,
                x2: 0,
                y2: 0,
                colorStops: [
                  { offset: 0, color: props.itemColor.maxColor },
                  { offset: 1, color: props.itemColor.minColor },
                ],
              },
            },
            barWidth: '30px',
            data: xAxisData,
          },
        ],
      };
    }

    const timer = ref();

    onMounted(async () => {
      await nextTick();
      myChart.value = echarts.init(chartsContainer.value);
      init();
      myChart.value.setOption(options.value);

      window.addEventListener('resize', () => {
        setTimeout(() => {
          myChart.value.resize();
        }, 500);
      });
      if (props.time) {
        timer.value = setInterval(() => {
          ctx.emit('callback');
        }, props.time);
      } else {
        ctx.emit('callback');
      }
    });

    return () => h(props.tag, { id: 'charts', ref: chartsContainer, style: { ...style, ...props.styles } });
  },
};
</script>
