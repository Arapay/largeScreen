<template>
  <div :id="id" :style="chartStyle" />
</template>

<script setup>
import * as echarts from 'echarts';
import { nextTick, onMounted, reactive, watch } from 'vue';

let myChart = null;
let chartDom = null;
let option = [];
const props = defineProps({
  id: { type: String, default: '' },
  chartStyle: {
    type: Object,
    default: () => {
      return {
        width: '100%',
        height: '100%',
      };
    },
  },
  config: {
    type: Object,
    default: () => {},
  },
});
const series = reactive([
  {
    type: 'gauge',
    progress: {
      show: true,
      width: 30,
    },
    title: {
      color: '#0f0',
      fontSize: 28,
      offsetCenter: ['0%', '40%'],
    },
    max: 100,
    radius: '80%',
    detail: {
      valueAnimation: true,
      color: '#e0e',
      fontSize: 36,
      offsetCenter: ['0%', '80%'],
      formatter: '{value}',
    },
    startAngle: 180,
    endAngle: 0,
    splitNumber: 6,
    data: [
      {
        value: 50,
        name: 'SCORE',
      },
    ],
    splitLine: {
      show: true,
      distance: -35,
      lineStyle: {
        color: 'rgba(51, 222, 251, 0.5)',
      },
    },
    axisTick: {
      show: false,
    },
    axisLabel: {
      show: false,
    },
    axisLine: {
      lineStyle: {
        width: 35,
        color: [[1, '#364E64']],
        opacity: 0.65,
      },
    },
    itemStyle: {
      color: '#f00',
    },
    pointer: {
      length: '50%',
      itemStyle: {
        color: '#00f',
      },
    },
  },
]);

function setOption(obj, option) {
  for (const name in obj) {
    if (option[name]) {
      if (obj[name].constructor == Object) {
        setOption(obj[name], option[name]);
      } else if (obj[name] instanceof Array) {
        // object string number
        if (obj[name][0].constructor == Object) {
          setOption(obj[name][0], option[name][0]);
        } else option[name] = obj[name];
      } else option[name] = obj[name];
    } else option[name] = obj[name];
  }

  return option;
}
watch(
  () => props.config,
  (val) => {
    const options = setOption(val, option);
    myChart && myChart.setOption(options);
  },
  {
    deep: true,
  },
);
onMounted(() => {
  nextTick(() => {
    chartDom = document.getElementById(props.id);
    myChart = echarts.init(chartDom);

    const _option = {
      series,
    };

    // 从prop.config中获取自定义配置的参数，一次循环匹配到option中
    // 不约定具体只传哪些参数不传那些参数，官方提供的配置参数都可传
    const options = setOption(props.config, _option);

    myChart.setOption(options);
    option = options;
  });
});
</script>
