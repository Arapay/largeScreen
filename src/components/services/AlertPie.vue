<script>
import { h } from 'vue';
// 引入 echarts 核心模块，核心模块提供了 echarts 使用必须要的接口。
import * as echarts from 'echarts/core';
// 引入柱状图图表，图表后缀都为 Chart
import { PieChart } from 'echarts/charts';
// 引入提示框，标题，直角坐标系组件，组件后缀都为 Component
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components';
// 引入 Canvas 渲染器，注意引入 CanvasRenderer 或者 SVGRenderer 是必须的一步
import { CanvasRenderer } from 'echarts/renderers';

// 注册必须的组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, PieChart, CanvasRenderer, LegendComponent]);
import ModuleBox from '@/components/libs/ModuleBox.vue';
export default {
  name: 'PieCharts',
  components: { ModuleBox },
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
    alertTypeCount: {
      type: Object,
      default: () => {
        return {
          critical: 0,
          important: 0,
          normal: 0,
          notice: 0,
        };
      },
    },
  },
  emits: ['callback'],
  data() {
    const self = this;

    return {
      style: {
        width: '100%',
        height: '280px',
      },
    };
  },
  watch: {
    alertTypeCount: {
      handler: function () {
        const self = this;
        self.options.series[0].data[0].value = self.alertTypeCount.critical;
        self.options.series[0].data[1].value = self.alertTypeCount.important;
        self.options.series[0].data[2].value = self.alertTypeCount.normal;
        self.options.series[0].data[3].value = self.alertTypeCount.notice;
        self.options.title.text =
          self.alertTypeCount.critical +
          self.alertTypeCount.important +
          self.alertTypeCount.normal +
          self.alertTypeCount.notice;
        self.myChart && self.myChart.setOption(self.options);
      },
      deep: true,
    },
  },
  mounted: function () {
    const self = this;
    self.$nextTick(function () {
      self.options = {
        color: ['#f55d3a', '#e1cd25', '#20e0ca', '#20e091'],
        title: {
          text:
            self.alertTypeCount.critical +
            self.alertTypeCount.important +
            self.alertTypeCount.normal +
            self.alertTypeCount.notice,
          subtext: '告警总数',
          left: 'center',
          top: '36%',
          textStyle: {
            fontSize: 24,
            color: '#1FD0BC',
          },
          subtextStyle: {
            fontSize: 24,
            color: '#FFFFFF',
          },
        },
        tooltip: {
          trigger: 'item',
          position: 'right',
        },

        series: [
          {
            name: '告警统计',
            type: 'pie',
            radius: ['55%', '75%'],
            avoidLabelOverlap: false,
            labelLine: { length: 50 },
            data: [
              {
                value: self.alertTypeCount.critical,
                name: '严重',
                label: {
                  formatter: '{c|}{b|{b}：{c}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                    c: {
                      borderColor: '#f55d3a',
                      width: 0,
                      borderWidth: 3,
                      height: 25,
                      align: 'left',
                    },
                    per: {
                      color: '#FFFFFF',
                      align: 'left',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                  },
                },
              },
              {
                value: self.alertTypeCount.important,
                name: '重要',
                label: {
                  formatter: '{c|}{b|{b}：{c}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                    c: {
                      borderColor: '#e1cd25',
                      width: 0,
                      borderWidth: 3,
                      height: 25,
                      align: 'left',
                    },
                    per: {
                      color: '#FFFFFF',
                      align: 'left',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                  },
                },
              },
              {
                value: self.alertTypeCount.normal,
                name: '提示',
                label: {
                  formatter: '{c|}{b|{b}：{c}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                    c: {
                      borderColor: '#20e0ca',
                      width: 0,
                      borderWidth: 3,
                      height: 25,
                      align: 'left',
                    },
                    per: {
                      color: '#FFFFFF',
                      align: 'left',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                  },
                },
              },
              {
                value: self.alertTypeCount.notice,
                name: '一般',
                label: {
                  formatter: '{c|}{b|{b}：{c}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                    c: {
                      borderColor: '#20e091',
                      width: 0,
                      borderWidth: 3,
                      height: 25,
                      align: 'left',
                    },
                    per: {
                      color: '#FFFFFF',
                      align: 'left',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                    },
                  },
                },
              },
            ],
          },
        ],
      };
      self.myChart = echarts.init(self.$el);
      self.myChart.setOption(self.options);

      if (self.time) {
        self.timer = setInterval(() => {
          self.$emit('callback');
        }, self.time);
      } else {
        self.$emit('callback');
      }
    });
  },
  render() {
    const self = this;
    return h(self.tag, { style: { ...self.style, ...self.styles } });
  },
};
</script>
