/** * 图表组件（百度 EChart） * @param {Array} options 数据集 * @param {String} width 图表插件宽度（默认：100%） *
@param {String} height 图表插件高度（默认：180px） * @param {Number} time 默认为空时只发起一次不定时回调，当 time
设置有参数的时候才发起定时回调 * * @return {Function} @callback 触发当前实例上的事件方法 * 调用示例：
<chart :dataConfig="dataConfig" width="100%" height="180px" time="3000" @callback="method"></chart>
**/

<script>
import { reactive, ref, shallowRef, h, watch, onMounted, nextTick } from 'vue';
// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入折线图表，图表后缀都为 Chart
import { PieChart } from 'echarts/charts';
// 引入提示框，标题，直角坐标系组件，组件后缀都为 Component
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, PieChart, CanvasRenderer]);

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
      const chartData = [
        {
          value: 320,
          name: '环保发电公司',
        },
        {
          value: 280,
          name: '碳中和公司',
        },
        {
          value: 110,
          name: '碳中和公司',
        },
        {
          value: 100,
          name: '皖能本部',
        },
      ];
      const colorList = ['#38FFC9', '#FFE777', '#1CD5FF', '#32A0FF'];
      const sum = chartData.reduce((per, cur) => per + cur.value, 0);
      const pieData1 = [];
      const pieData2 = [];
      const pieData3 = [];

      const gapData = {
        name: '',
        itemStyle: {
          color: 'transparent',
        },
      };
      for (let i = 0; i < chartData.length; i++) {
        // 第一圈数据
        pieData1.push({
          ...chartData[i],
          itemStyle: {
            color: colorList[i],
          },
        });
        pieData1.push(gapData);

        // 第二圈数据
        pieData2.push({
          ...chartData[i],
          itemStyle: {
            color: colorList[i],
            opacity: 0.6,
          },
        });
        pieData2.push(gapData);

        pieData3.push({
          ...chartData[i],
          itemStyle: {
            color: colorList[i],
            opacity: 0.2,
          },
        });
        pieData3.push(gapData);
      }

      options.value = {
        tooltip: {
          show: false,
        },
        grid: {
          top: 35,
          right: 30,
          bottom: 20,
          left: 30,
        },
        color: colorList,
        label: {
          show: false,
        },
        series: [
          {
            name: '消息来源',
            type: 'pie',
            radius: ['63%', '70%'],
            data: pieData1,
            label: {
              show: true,
              fontSize: '24px',
              color: '#FFFFFF',
              align: 'left',
              rich: {
                name: {
                  color: '#ffffff',
                  fontSize: '28px',
                },
              },
              formatter(item) {
                return `{name|${item.name}\n${item.value}}`;
              },
            },
            labelLine: {
              lineStyle: {
                type: 'solid',
                width: 4,
              },
              length: 60,
              length2: 40,
            },
            labelLayout: {
              align: 'left',
            },
          },
          {
            type: 'pie',
            radius: ['56%', '63%'],
            label: {
              show: false,
            },
            labelLine: {
              show: false,
            },
            silent: true,
            data: pieData2,
          },
          {
            type: 'pie',
            radius: ['49%', '56%'],
            label: {
              show: false,
            },
            labelLine: {
              show: false,
            },
            silent: true,
            data: pieData3,
          },
          {
            name: '人员总数',
            type: 'pie',
            radius: ['0', '0'],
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
            data: [sum],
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
