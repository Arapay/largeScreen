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
    subText: {
      type: String,
      default: '总数',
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
    colorList1: {
      type: Array,
      default: function () {
        return [
          'rgba(50, 160, 255, 1)',
          'rgba(11, 26, 47, 1)',
          'rgba(56, 255, 201, 1)',
          'rgba(11, 26, 47, 1)',
          'rgba(255, 231, 119, 1)',
          'rgba(11, 26, 47, 1)',
          'rgba(28, 213, 255, 1)',
          'rgba(11, 26, 47, 1)',
        ];
      },
    },
    alertTypeCount: {
      type: Object,
      default: () => {
        return {
          critical: {
            value: 50,
            name: '环保发电公司',
          },
          important: {
            value: 50,
            name: '碳中和公司',
          },
          normal: {
            value: 50,
            name: '财务公司',
          },
          notice: {
            value: 50,
            name: '皖能本部',
          },
        };
      },
    },
  },
  emits: ['callback'],
  data() {
    return {
      style: {
        width: '100%',
        height: '450px',
      },
    };
  },
  watch: {
    alertTypeCount: {
      handler: function () {
        const self = this;
        self.options.series[0].data[0].value = self.alertTypeCount.critical.value;
        self.options.series[0].data[1].value = self.alertTypeCount.important.value;
        self.options.series[0].data[2].value = self.alertTypeCount.normal.value;
        self.options.series[0].data[3].value = self.alertTypeCount.notice.value;
        self.options.title.text =
          self.alertTypeCount.critical.value +
          self.alertTypeCount.important.value +
          self.alertTypeCount.normal.value +
          self.alertTypeCount.notice.value;
        self.myChart && self.myChart.setOption(self.options);
      },
      deep: true,
    },
  },
  mounted() {
    const self = this;
    self.$nextTick(function () {
      self.options = {
        title: {
          text: this.subText,
          subtext:
            self.alertTypeCount.critical.value +
            self.alertTypeCount.important.value +
            self.alertTypeCount.normal.value +
            self.alertTypeCount.notice.value,
          left: 'center',
          top: '43%',
          textStyle: {
            fontSize: 24,
            color: '#fff',
          },
          subtextStyle: {
            fontSize: 28,
            color: '#FFFFFF',
          },
        },
        tooltip: {
          trigger: 'item',
          position: 'right',
        },

        series: [
          {
            name: '人员总数',
            type: 'pie',
            radius: ['60%', '68%'],
            avoidLabelOverlap: false,
            labelLine: { length: 50 },
            startAngle: 180,
            minAngle: 5,
            z: 1,
            color: [
              'rgba(50, 160, 255, 1)',
              'rgba(11, 26, 47, 1)',
              'rgba(56, 255, 201, 1)',
              'rgba(11, 26, 47, 1)',
              'rgba(255, 231, 119, 1)',
              'rgba(11, 26, 47, 1)',
              'rgba(28, 213, 255, 1)',
              'rgba(11, 26, 47, 1)',
            ],
            data: [
              {
                value: self.alertTypeCount.critical.value,
                name: self.alertTypeCount.critical.name,
                label: {
                  formatter: '{c|}{b|{b}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                      align: 'left',
                    },
                    c: {
                      borderColor: 'rgba(50, 160, 255, 1)',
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
              { value: 1 },
              {
                value: self.alertTypeCount.important.value,
                name: self.alertTypeCount.important.name,
                label: {
                  formatter: '{c|}{b|{b}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                      align: 'left',
                    },
                    c: {
                      borderColor: 'rgba(56, 255, 201, 1)',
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
              { value: 1 },
              {
                value: self.alertTypeCount.normal.value,
                name: self.alertTypeCount.normal.name,
                label: {
                  formatter: '{c|}{b|{b}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                      align: 'left',
                    },
                    c: {
                      borderColor: 'rgba(255, 231, 119, 1)',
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
              { value: 1 },
              {
                value: self.alertTypeCount.notice.value,
                name: self.alertTypeCount.notice.name,
                label: {
                  formatter: '{c|}{b|{b}}\n{c|}{per|{d}%}  ',
                  padding: [4, 8],
                  rich: {
                    b: {
                      color: '#FFFFFF',
                      fontSize: 28,
                      verticalAlign: 'middle',
                      padding: [0, 6],
                      align: 'left',
                    },
                    c: {
                      borderColor: 'rgba(28, 213, 255, 1)',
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
              { value: 1 },
            ],
          },
          {
            name: '人员总数',
            type: 'pie',
            startAngle: 180,
            minAngle: 5,
            z: 2,
            radius: ['53%', '60%'],
            label: {
              show: false,
            },
            data: [
              { value: self.alertTypeCount.critical.value, itemStyle: { opacity: 0.6, color: 'rgb(50, 160, 255)' } },
              { value: 1 },
              { value: self.alertTypeCount.important.value, itemStyle: { opacity: 0.6, color: 'rgb(56, 255, 201)' } },
              { value: 1 },
              { value: self.alertTypeCount.normal.value, itemStyle: { opacity: 0.6, color: 'rgb(255, 231, 119)' } },
              { value: 1 },
              { value: self.alertTypeCount.notice.value, itemStyle: { opacity: 0.6, color: 'rgb(28, 213, 255)' } },
              { value: 1 },
            ],
          },

          {
            name: '人员总数',
            type: 'pie',
            startAngle: 180,
            label: {
              show: false,
            },
            minAngle: 5,
            radius: ['45%', '53%'],
            data: [
              { value: self.alertTypeCount.critical.value, itemStyle: { opacity: 0.2, color: 'rgb(50, 160, 255)' } },
              { value: 1 },
              { value: self.alertTypeCount.important.value, itemStyle: { opacity: 0.2, color: 'rgb(56, 255, 201)' } },
              { value: 1 },
              { value: self.alertTypeCount.normal.value, itemStyle: { opacity: 0.2, color: 'rgb(255, 231, 119)' } },
              { value: 1 },
              { value: self.alertTypeCount.notice.value, itemStyle: { opacity: 0.2, color: 'rgb(28, 213, 255)' } },
              { value: 1 },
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
    window.addEventListener('resize', this.resize);
    this.resize();
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resize);
  },
  methods: {
    resize() {
      setTimeout(() => {
        this.myChart.resize();
      }, 500);
    },
  },
  render() {
    const self = this;
    return h(self.tag, { style: { ...self.style, ...self.styles } });
  },
};
</script>
