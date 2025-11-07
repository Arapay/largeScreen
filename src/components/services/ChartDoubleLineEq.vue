/** * 图表组件（百度 EChart） * @param {Array} options 数据集 * @param {String} width 图表插件宽度（默认：100%） *
@param {String} height 图表插件高度（默认：180px） * @param {Number} time 默认为空时只发起一次不定时回调，当 time
设置有参数的时候才发起定时回调 * * @return {Function} @callback 触发当前实例上的事件方法 * 调用示例：
<chart :dataConfig="dataConfig" width="100%" height="180px" time="3000" @callback="method"></chart>
**/

<script>
import { reactive, ref, shallowRef, h, watch, onMounted, nextTick } from 'vue';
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
      default: '440px',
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
      width: props.lineWidth,
      height: props.lineHeight,
    });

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
        legend: [
          {
            data: ['警告', '隐患'],
            right: 20,
            itemGap: 10, // 设置图例文字和标记之间的间隔
            textStyle: {
              textAlign: 'left', // 将文字设置为右对齐
              color: '#fff',
              fontSize: '24px',
              fontWeight: '300',
            }, // 设置标签文字颜色
          },
        ],
        color: ['#28D4AE', '#67B6FF'],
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
              showMinLabel: false,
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
        series: [
          {
            name: '警告',
            symbol: 'none', // 设置折线上的标记点为无
            yAxisIndex: 0,
            lineStyle: {
              color: '#16639F',
              width: 4,
            },
            type: 'line',
            smooth: true,
            areaStyle: {
              color: 'rgba(34, 123, 205, 0.1)',
            },

            data: props.dataConfig.data.warn,
          },
          {
            name: '隐患',
            symbol: 'none', // 设置折线上的标记点为无
            yAxisIndex: 0,
            lineStyle: {
              color: '#28D4AE',
              width: 4,
            },
            type: 'line',
            smooth: true,
            areaStyle: {
              color: 'rgba(34, 123, 205, 0.1)',
            },

            data: props.dataConfig.data.risk,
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
