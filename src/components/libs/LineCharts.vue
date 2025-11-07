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
      height: '320px',
    });

    const chartsContainer = ref();
    const options = ref();
    const myChart = shallowRef();

    watch(
      () => props.dataConfig,
      () => {
        if (myChart.value) {
          init();
          myChart.value.setOption(options.value);
        }
      },
      {
        deep: true,
      },
    );

    function init() {
      options.value = {
        color: ['#67B6FF', '#28D4AE'],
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
            boundaryGap: false,
            axisLine: {
              lineStyle: {
                color: '#227BCD',
                width: 4,
              },
            },
            axisLabel: { fontSize: 24, color: 'rgba(255, 255, 255, 0.8)' },
            data: props.dataConfig.category,
          },
        ],
        grid: {
          left: '2%',
          right: '2%',
          bottom: '1%',
          containLabel: true,
        },
        yAxis: [
          {
            type: 'value',
            name: '(kwh)',
            nameTextStyle: {
              fontSize: 24,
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
              fontSize: 24,
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(255, 255, 255, 0.2)',
                type: 'dashed',
              },
            },
            position: 'left',
          },
          {
            type: 'value',
            name: '(t)',
            nameTextStyle: {
              fontSize: 24,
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
              fontSize: 24,
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(255, 255, 255, 0.2)',
                type: 'dashed',
              },
            },
            position: 'right',
          },
        ],
        series: [
          {
            name: '电',
            yAxisIndex: 0,
            lineStyle: {
              color: '#67B6FF',
              width: 4,
            },
            type: 'line',
            smooth: true,
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: '#227BCD10',
                },
                {
                  offset: 1,
                  color: '#227BCD10',
                },
              ]),
            },
            data: props.dataConfig.data.elec,
          },
          {
            name: '水',
            yAxisIndex: 1,
            lineStyle: {
              color: '#28D4AE',
              width: 4,
            },
            type: 'line',
            smooth: true,
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: '#227BCD10',
                },
                {
                  offset: 1,
                  color: '#227BCD10',
                },
              ]),
            },
            data: props.dataConfig.data.water,
          },
        ],
      };
    }

    const timer = ref();

    function resize() {
      setTimeout(() => {
        myChart.value.resize();
      }, 500);
    }

    onBeforeUnmount(() => {
      clearInterval(timer.value);
      window.removeEventListener('resize', resize);
    });

    onMounted(async () => {
      await nextTick();
      myChart.value = echarts.init(chartsContainer.value);
      init();
      myChart.value.setOption(options.value);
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

    return () => h(props.tag, { id: 'charts', ref: chartsContainer, style: { ...style, ...props.styles } });
  },
};
</script>
