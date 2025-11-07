<script>
import { h } from 'vue';
import * as echarts from 'echarts/core';
import { GaugeChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([GaugeChart, CanvasRenderer]);

export default {
  name: 'GaugeProgress',
  props: {
    progressColor: {
      // 进度条颜色配置，可以是渐变，参考官方
      type: [String, Object],
      default: 'rgba(103, 182, 255, 1)',
    },
    dataObj: {
      // 数据 {  name: "总数", value: "98", }
      type: Object,
      default: () => {
        return { name: '总数', value: '98' };
      },
    },
    // 默认标签
    tag: {
      type: String,
      default: 'div',
    },
    max: {
      // 总进度量
      type: Number,
      default: 100,
    },
    styles: {
      type: Object,
      default: () => {
        return {};
      },
    },
    unit: {
      type: String,
      default: '',
    },
  },
  emits: ['callback'],
  data() {
    return {
      style: {
        width: '190px',
        height: '195px',
      },
      options: {},
    };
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
  watch: {
    dataObj: {
      handler(newVal, oldVal) {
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
      deep: true
    }
  },
  methods: {
    isType(val, type) {
      return Object.prototype.toString.call(val) == `[object ${type}]`;
    },
    init() {
      const _this = this;
      _this.options = {
        series: [
          {
            type: 'gauge',
            radius: '100%',
            center: ['50%', '50%'],
            max: _this.max,
            startAngle: 216,
            endAngle: -36,
            axisLine: {
              show: true,
              lineStyle: {
                width: 28,
                color: [[1, 'rgba(103,182,255,0.2)']], // 图表背色
              },
            },
            progress: {
              show: true,
              width: 28,
              itemStyle: {
                // color: _this.isType(_this.progressColor, 'String') ? _this.progressColor : { colorStops: _this.progressColor }
                color: _this.progressColor,
              },
            },
            // 分隔线样式。
            splitLine: {
              show: false,
            },
            axisLabel: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            pointer: {
              show: false,
            },
            // 配置底部文字
            title: {
              show: true,
              borderRadius: [18, 18, 18, 18],
              backgroundColor: 'rgba(103,182,255,0.2)',
              borderColor: '#67B6FF',
              borderWidth: 2,
              offsetCenter: ['0%', '75%'], // x, y，单位px
              width: 126,
              height: 36,
              color: '#ddd',
              fontSize: 24,
            },
            // 配制中间数据。
            detail: {
              show: true,
              fontWeight: 'bold',
              offsetCenter: [0, '-5%'],
              color: '#ddd',
              formatter: function (params) {
                return _this?.unit ? `{value|${params}}{unit|${_this.unit}}` : params;
                // return params;
              },
              fontSize: 44,
              rich: {
                value: {
                  fontSize: 44,
                  color: '#fff',
                },
                unit: {
                  fontSize: 28,
                  color: '#fff',
                  lineHeight: 28,
                  verticalAlign: 'bottom',
                },
              },
            },
            data: [_this.dataObj],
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
