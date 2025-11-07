<script>
import useElectronIcon from '@/assets/project/useage_electron_total.png';
import useWaterIcon from '@/assets/project/useage_water_total.png';
import ModuleBox from '@/components/libs/ModuleBox.vue';
import UseageTab from '@/components/services/UseageTab.vue';
import UseageInfo from '@/components/services/UseageInfo.vue';
import { yearElecWaterData,todayElecWaterData } from '@/api/elewater.js';
export default {
  name: 'UseAgeTotal',
  components: { ModuleBox, UseageTab, UseageInfo },
  data() {
    return {
      totalElectron: {
        desc: '年度用电',
        iconImg: useElectronIcon,
        unit: 'kwh',
        trendDirect: 'up', // 总体电用量是增加还是减少
        trendData: 2, // 年度用电增加百分比
        useAge: 123456, // 用电总量
      },
      totalWater: {
        desc: '年度用水',
        iconImg: useWaterIcon,
        unit: 't',
        trendDirect: 'down', // 总体电用量是增加还是减少
        trendData: 2, // 年度用电增加百分比
        useAge: 34556, // 用电总量
      },
      todayElectron: {
        desc: '今日用电',
        unit: 'kwh',
        trendDirect: 'up',
        useAge: 123,
        trendData: 5,
      },
      todayWater: {
        desc: '今日用水',
        unit: 't',
        trendDirect: 'down',
        useAge: 333,
        trendData: 8,
      },
    };
  },
  created() {},
  // mounted() {
  //   this.fetchData();
  // },
  methods: {
    async fetchData() {
      try {
        const response = await yearElecWaterData({timeType: 'YEAR'})
        const todayResponse = await todayElecWaterData({timeType: 'YEAR'})
        this.totalElectron.useAge = response.data.accountYearElec
        this.totalWater.useAge = response.data.accountYearWater
        this.todayElectron.useAge = todayResponse.data.accountTodayElec
        this.todayWater.useAge = todayResponse.data.accountTodayWater
        // console.log(todayResponse)
        console.log(this.todayElectron.useAge, this.todayWater.useAge)
      } catch (error) {
        console.error(error)
      }
    },
  },
};
</script>
<template>
  <ModuleBox title="园区总体用能" height="337px">
    <div class="useage-info">
      <div class="useage-totoal-wrapper">
        <UseageTab
          theme-color="electron"
          :trend-direct="totalElectron.trendDirect"
          :useage-data="totalElectron.useAge"
          :useage-unit="totalElectron.unit"
          :useage-desc="totalElectron.desc"
          :trend-data="totalElectron.trendData"
        >
          <template #img-context>
            <img :src="totalElectron.iconImg" />
          </template>
          <template #content-info>
            <div class="total-useage-info-wrap">
              <UseageInfo
                :info-desc="totalElectron.desc"
                :direct="totalElectron.trendDirect"
                :trend-data="totalElectron.trendData"
              />
            </div>
          </template>
        </UseageTab>
        <UseageTab
          theme-color="water"
          :trend-direct="totalWater.trendDirect"
          :useage-data="totalWater.useAge"
          :useage-unit="totalWater.unit"
          :useage-desc="totalWater.desc"
          :trend-data="totalWater.trendData"
        >
          <template #img-context>
            <img :src="totalWater.iconImg" />
          </template>
          <template #content-info>
            <div class="total-useage-info-wrap">
              <UseageInfo
                :info-desc="totalWater.desc"
                :direct="totalWater.trendDirect"
                :trend-data="totalWater.trendData"
              />
            </div>
          </template>
        </UseageTab>
      </div>
      <div class="useage-today-wrapper">
        <div class="today-useage-wrap useage-electron">
          <UseageInfo
            :info-desc="todayElectron.desc"
            :direct="todayElectron.trendDirect"
            :trend-data="todayElectron.trendData"
          >
            <template #info-data>
              <span class="today-useage-data">
                <span class="useage-data">{{ todayElectron.useAge }}</span>
                <span class="useage-unit">{{ todayElectron.unit }}</span>
              </span>
            </template>
          </UseageInfo>
        </div>
        <div class="today-useage-wrap useage-water">
          <UseageInfo :info-desc="todayWater.desc" :direct="todayWater.trendDirect" :trend-data="todayWater.trendData">
            <template #info-data>
              <span class="today-useage-data">
                <span class="useage-data">{{ todayWater.useAge }}</span>
                <span class="useage-unit">{{ todayWater.unit }}</span>
              </span>
            </template>
          </UseageInfo>
        </div>
      </div>
    </div>
  </ModuleBox>
</template>

<style lang="scss" scoped>
$electronColor: #28d4ae;
$waterColor: #6eccfc;
.useage-info {
  pointer-events: none;
  //display: flex;
  margin-top: 44px;
  margin-bottom: 40px;
  position: relative;
}
.useage-totoal-wrapper {
  display: flex;
  .total-useage-info-wrap {
    margin-top: 10px;
  }
}
.useage-today-wrapper {
  display: flex;
  margin-top: 10px;
  .today-useage-wrap {
    flex: 1;
    background: rgba(53, 88, 157, 0.2);
    margin: 0 5px;
    padding: 13px 8px 12px 14px;
    .today-useage-data {
      display: inline-block;
      vertical-align: middle;
      margin-left: 14px;
    }
    .useage-data {
      font-size: 40px;
    }
    .useage-unit {
      font-size: 28px;
    }
    &.useage-electron {
      .useage-data,
      .useage-unit {
        color: $electronColor;
      }
    }
    &.useage-water {
      .useage-data,
      .useage-unit {
        color: $waterColor;
      }
    }
  }
}
</style>
