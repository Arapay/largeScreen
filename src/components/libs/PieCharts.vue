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
import { PieChart } from 'echarts/charts';
// 引入提示框，标题，直角坐标系组件，组件后缀都为 Component
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, PieChart, CanvasRenderer, LegendComponent]);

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
      height: '482px',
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
      let total = 0;
      props.dataConfig.data.map((item) => {
        total += item.value;
      });
      options.value = {
        legend: {
          orient: 'vertical',
          right: '10%',
          top: '30%',
          icon: 'circle',
          itemWidth: 12,
          itemHeight: 12,
          textStyle: {
            fontSize: '28px',
            color: '#ffffff',
          },
          formatter: props.dataConfig.legendFormatter,
        },
        color: ['#3B9FFF', '#36CBCC', '#4ECB73', '#FAD336', '#F2637B', '#975FE4'],
        series: [
          {
            type: 'pie',
            radius: ['50%', '60%'],
            left: '-40%',
            avoidLabelOverlap: false,
            label: {
              show: false,
            },
            data: props.dataConfig.data,
          },
          {
            name: '资产总数',
            type: 'pie',
            radius: ['0%', '0%'],
            left: '-40%',
            itemStyle: {
              color: 'transparent',
            },
            label: {
              position: 'inside',
              formatter: `{serie|{a}}\n\n{data|{c}}`,
              rich: {
                data: {
                  fontWeight: '400',
                  fontSize: 32,
                  color: `#FFFFFF`,
                  lineHeight: 36,
                  textBorderColor: `transparent`,
                  textBorderWidth: 0,
                },
                serie: {
                  fontSize: 32,
                  color: `#FFFFFF`,
                  textBorderColor: `transparent`,
                  textBorderWidth: 0,
                },
              },
            },
            labelLine: {
              show: false,
            },
            data: [total],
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
