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
      type: Array,
      default: () => {
        return [
          {
            name: '安徽省',
            value: 98,
          },
          {
            name: '上海市',
            value: 72,
          },
          {
            name: '北京市',
            value: 36,
          },
        ];
      },
    },
  },
  emits: ['callback'],
  setup(props, ctx) {
    const style = reactive({
      width: '100%',
      height: '482px',
    });
    // const lineData = []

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
    function createData() {
      return props.dataConfig.map((item) => {
        console.log(item.name);
        return item.name;
      });
    }
    function createValueData() {
      return props.dataConfig.map((item) => {
        console.log(item.value);
        return item.value;
      });
    }
    function init() {
      options.value = {
        backgroundColor: 'rgba(11, 26, 47, 0)',
        grid: {
          top: 3, // 设置条形图的边距
          bottom: 3,
          left: 3,
          right: 3,
        },
        xAxis: {
          splitLine: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
        yAxis: [
          {
            type: 'category',
            inverse: true,
            data: createData(),
            axisLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            axisLabel: {
              show: true,
              verticalAlign: 'bottom',
              color: '#fff',
              fontSize: 28,
              fontFamily: 'PingFang SC',
              align: 'left',
              padding: [0, 0, 15, 10],
              formatter: (name) => {
                return `${name}`; // 名称
              },
            },
            offset: 0,
          },
          {
            type: 'category',
            inverse: true,
            axisTick: 'none',
            axisLine: 'none',
            show: true,
            axisLabel: {
              padding: [0, 15, 15, 0],
              verticalAlign: 'bottom',
              align: 'right',
              color: '#fff',
              fontSize: 28,
              fontFamily: 'PingFang SC',
              formatter: (params) => {
                return `${params}`;
              },
            },
            data: props.dataConfig, // 占比
          },
        ],
        series: [
          {
            // 内
            type: 'bar',
            barWidth: 16,
            barCateGoryGap: 10,
            legendHoverLink: false,
            silent: true,
            itemStyle: {
              borderRadius: 8,
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: props.itemColor.maxColor, // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: props.itemColor.minColor, // 0% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
            label: {
              show: false,
            },
            data: createValueData(),
            z: 2,
            animationEasing: 'elasticOut',
          },
          {
            name: '外框',
            type: 'bar',
            barCateGoryGap: 10,
            barGap: '-100%', // 设置外框粗细
            data: [100, 100, 100],
            // new Array(props.dataConfig.length).fill(200),
            barWidth: 16,
            itemStyle: {
              color: '#2C5993',
              borderRadius: 8,
            },
            z: 0,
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
