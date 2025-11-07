<script>
import CrossBarCharts from '@/components/services/CrossBarCharts.vue';
import ModuleBox from '@/components/libs/ModuleBox.vue';
import { reactive } from 'vue';
import * as echarts from 'echarts';
import ChartBarCube from '@/components/services/ChartBarCube.vue';

export default {
  name: 'ReleaseInfo',
  components: { ModuleBox, ChartBarCube, CrossBarCharts },

  data() {
    return {
      myChart: null,
      dataConfig: [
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
      ],
      options: [],
      infoData: JSON.parse(JSON.stringify(Array.from({ length: 60 }).fill({ name: '', status: '正常' }))).map((r) => {
        return {
          name: `${['室外', '大厅', '1F', 'B1'][this.random(0, 3)]}信息发布${['大屏', '一体机'][this.random(0, 1)]}`,
          status: r.status,
        };
      }),
      active: 1,
      pageSize: 8,
    };
  },
  computed: {
    filterlist() {
      const index = (this.active - 1) * this.pageSize;
      const step = index + this.pageSize;
      return this.infoData.slice(index, step);
    },
  },
  mounted() {
    this.myChart = echarts.init(document.getElementById('pie'));
    this.init();
  },
  methods: {
    random(start, end) {
      const choice = end - start + 1;
      return Math.floor(Math.random() * choice + start);
    },
    changePage(index) {
      this.active = index;
    },
    init() {
      this.options = {
        color: ['#0C76D2', '#1BD797'],
        series: [
          {
            name: 'Access From',
            type: 'pie',
            radius: '100%',
            labelLine: {
              show: false,
            },
            label: {
              show: false,
            },
            data: [
              { value: 16, name: '正常' },
              { value: 6, name: '异常' },
            ],
          },
        ],
      };
      this.myChart.setOption(this.options);
    },
  },
};
</script>

<template>
  <ModuleBox title="本周访客" height="1120px" width="100%">
    <div>
      <p>访客地域top3</p>
      <CrossBarCharts :data-config="dataConfig" style="width: 100%; height: 250px" />
    </div>
    <div>
      <p>访客类别</p>
      <div class="header">
        <div class="equipment header-left">
          <span class="name">女性</span>
          <span class="number">40</span><span class="ren">人</span>
          <span class="number">34%</span>
        </div>
        <div class="chart">
          <div id="pie" />
        </div>
        <div class="equipment header-right">
          <span class="name">男性</span>
          <span class="number">220</span><span class="ren">人</span>
          <span class="number">56%</span>
        </div>
      </div>
    </div>
    <div>
      <ChartBarCube />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
p {
  margin: 33px 0 33px 0;
  font-size: 32px;
  text-align: left;
  color: #fff;
}
.header {
  height: 107px;
  display: flex;
  margin-top: 45px;
  .equipment {
    flex: 1;
    border: 2px solid rgba(22, 108, 221, 1);
    box-shadow: 0 0 20px 10px rgba(120, 190, 255, 0.2);
    outline: 5px solid rgba(103, 182, 255, 0.2); /* 创建内发光效果 */
    border-radius: 8px;
    display: flex;
    background-color: rgba(13, 40, 69, 1);
    justify-content: center;
    align-items: center;
    .name {
      font-size: 28px;
    }
    .ren {
      font-size: 28px;
      color: #fff;
    }
    .number {
      text-align: end;
      flex-basis: 80px;
      font-size: 32px;
      font-weight: 500;
      letter-spacing: 1.5px;
    }
  }
  .chart {
    z-index: 11;
    pointer-events: none;
    margin: -14.5px -13px 0 -13px;
    #pie {
      width: 134px;
      height: 134px;
    }
  }
  .header-left {
    border-right: unset;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    position: relative;
    overflow: hidden;
    .name {
      color: #1bd797;
    }
    .number {
      &::before {
        content: '';
        position: absolute;
        top: -20px;
        right: -114px;
        width: 134px;
        height: 134px;
        border-radius: 50%;
        border: 2px solid #166cdd;
        box-shadow: 0 0 5px 5px rgba(103, 182, 255, 0.5);
      }
    }
  }
  .header-right {
    border-left: unset;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    position: relative;
    overflow: hidden;
    .name {
      color: #32a0ff;
      &::before {
        content: '';
        position: absolute;
        top: -20px;
        left: -114px;
        width: 134px;
        height: 134px;
        border-radius: 50%;
        border: 2px solid #166cdd;
        box-shadow: 0 0 5px 5px rgba(103, 182, 255, 0.5);
      }
    }
  }
}
</style>
