/** * 图表组件（百度 EChart） * @param {Array} options 数据集 * @param {String} width 图表插件宽度（默认：100%） *
@param {String} height 图表插件高度（默认：180px） * @param {Number} time 默认为空时只发起一次不定时回调，当 time
设置有参数的时候才发起定时回调 * * @return {Function} @callback 触发当前实例上的事件方法 * 调用示例：
<chart :dataConfig="dataConfig" width="100%" height="180px" time="3000" @callback="method"></chart>
**/

<script>
import { reactive, ref, shallowRef, h, watch, onMounted, nextTick } from 'vue';
import { chartsFormatter } from '@/utils/index';
// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts';
// 引入折线图表，图表后缀都为 Chart
import 'echarts-liquidfill';
// 引入提示框，标题，直角坐标系组件，组件后缀都为 Component
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, CanvasRenderer, LegendComponent]);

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
      const value = 0.3421;
      options.value = {
        // backgroundColor: '#0d2d42',
        title: [
          {
            text: '待处理警告',
            subtext: '122',
            top: 'middle',
            left: 'middle',
            itemGap: 30,
            textAlign: 'center',
            textVerticalAlign: 'middle',
            subtextStyle: {
              fontSize: '36',
              fontWeight: '500',
              color: '#fff',
              // align: 'center'
            },
            fontSize: '24',
            color: '#fff',
          },
        ],
        series: [
          {
            name: '最外层-虚线',
            type: 'gauge',
            radius: '84%',
            startAngle: 0,
            endAngle: 360,
            splitNumber: 6,
            axisLine: {
              show: true,
              lineStyle: {
                color: [[1, '#169FFF']],
                width: 2,
              },
            },
            axisTick: {
              distance: 0,
              length: 19,
              lineStyle: {
                color: {
                  colorStops: [
                    {
                      offset: 0,
                      color: 'rgba(2, 87, 244, 0.3)', // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: 'rgba(2, 87, 244, 0.3)', // 100% 处的颜色
                    },
                  ],
                },
                width: 2,
              },
              splitNumber: 6,
            },
            splitLine: {
              show: false,
            },
            axisLabel: {
              show: false,
            },
            pointer: {
              show: false,
            },
          },
          {
            type: 'liquidFill',
            radius: '68%',
            z: 5,
            center: ['50%', '50%'],
            amplitude: 14,
            backgroundStyle: {
              color: 'rgba(22, 159, 255, 0)',
            },
            color: [
              {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 1,
                    color: 'rgba(3, 71, 155, 0.3)',
                  },
                  {
                    offset: 0,
                    color: 'rgba(110, 170, 252, 0.3)',
                  },
                ],
                globalCoord: false,
              },
              {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 1,
                    color: 'rgba(3, 71, 155, 0.7)',
                  },
                  {
                    offset: 1,
                    color: 'rgba(110, 170, 252, 0.7)',
                  },
                ],
                globalCoord: false,
              },
              {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  {
                    offset: 1,
                    color: 'rgba(3, 71, 155, 1)',
                  },
                  {
                    offset: 0,
                    color: 'rgba(110, 170, 252, 1)',
                  },
                ],
                globalCoord: false,
              },
            ],
            data: [
              value + 0.02,
              {
                value: value - 0.01,
              },
              value - 0.01,
            ],
            label: {
              formatter: '',
            },
            outline: {
              show: false,
              borderDistance: 0,
              itemStyle: {
                borderWidth: 2,
                borderColor: '#2AECFF',
              },
            },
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
