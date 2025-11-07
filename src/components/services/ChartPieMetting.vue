<script>
import * as echarts from 'echarts/core';
import { h } from 'vue';
import { TitleComponent } from 'echarts/components';
import { PieChart } from 'echarts/charts';
import { LabelLayout } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([TitleComponent, PieChart, CanvasRenderer, LabelLayout]);
export default {
  name: 'ChartPieMetting',
  props: {
    text: {
      type: String,
      default: '巡检任务',
    },
    onename: {
      type: String,
      default: '已完成',
    },
    twoname: {
      type: String,
      default: '未完成',
    },
    total: {
      type: Number,
      default: 6,
    },
    used: {
      type: Number,
      default: 2,
    },
    // 默认标签
    tag: {
      type: String,
      default: 'div',
    },
    styles: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  emits: ['callback'],
  data() {
    return {
      style: {
        height: '450px',
      },
      myChart: null,
      options: {},
    };
  },
  computed: {
    surplus() {
      return this.total - this.used;
    },
  },
  mounted() {
    const _this = this;
    _this.$nextTick(() => {
      _this.myChart = echarts.init(_this.$el);
      _this.init();

      if (_this.time) {
        _this.timer = setInterval(() => {
          _this.$emit('callback');
        }, _this.time);
      } else {
        _this.$emit('callback');
      }
    });
  },
  methods: {
    init() {
      const _this = this;
      _this.options = {
        title: {
          text: _this.total + '',
          subtext: this.text,
          left: 'center',
          top: '40%',
          textStyle: {
            fontSize: 48,
            color: '#fff',
            fontWeight: 'bold',
          },
          subtextStyle: {
            fontSize: 28,
            color: 'rgba(255, 255, 255, 0.8',
          },
        },
        grid: {
          top: '-10%',
        },
        series: [
          // 最外圈的环
          {
            name: 'Outer Border',
            type: 'pie',
            selectedMode: 'false',
            radius: ['79.5%', '80%'],
            data: [{ value: 88, name: '' }],
            itemStyle: {
              color: 'rgba(74, 130, 207, 1)',
              shadowColor: 'rgba(74, 130, 207, 1)',
              shadowBlur: 20,
            },
            labelLine: {
              show: false,
            },
          },
          {
            name: 'Inner Circle',
            type: 'pie',
            radius: ['48%', '60%'],
            labelLine: {
              length: 30,
              length2: 60,
              lineStyle: {
                width: 3,
                color: 'rgba(74, 130, 207, 1)',
              },
            },
            label: {
              formatter: '{b|{b}}\n{c|{c}}',
              rich: {
                b: {
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: 28,
                },
                c: {
                  color: 'rgba(110, 170, 252, 1)',
                  fontSize: 48,
                  fontWeight: 'bold',
                  lineHeight: 60,
                  align: 'left',
                },
              },
            },
            data: [
              {
                value: _this.used,
                name: this.onename,
                itemStyle: {
                  color: 'RGBA(41, 212, 174, 0.4)',
                },
              },
              {
                value: _this.surplus,
                name: this.twoname,
                itemStyle: {
                  color: 'RGBA(110, 170, 252, 0.4)',
                },
              },
            ],
          },
          {
            name: 'Inner Circle',
            type: 'pie',
            radius: ['36%', '48%'],
            labelLine: {
              show: false,
            },
            label: {
              show: false,
            },
            data: [
              {
                value: _this.used,
                itemStyle: {
                  color: 'RGBA(41, 212, 174, 1)',
                },
              },
              {
                value: _this.surplus,
                itemStyle: {
                  color: 'RGBA(110, 170, 252, 1)',
                },
              },
            ],
          },
        ],
      };
      _this.myChart.setOption(_this.options);
    },
  },
  render() {
    const _this = this;
    return h(_this.tag, { style: { ..._this.style, ..._this.styles } });
  },
};
</script>
