<template>
  <ModuleBox title="企业用水排名" height="450px">
    <BarChartTL class="water-info" :data="dataList" :category-data="categoryList" :unit="'(kt)'" style="height:450px"/>
  </ModuleBox>
</template>

<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import BarChartTL from '@/components/services/BarChartTL';
import {getEnergyWaterRank} from '@/api/energy.js'
export default {
  name: 'EnergyWater',
  components: {
    ModuleBox,
    BarChartTL,
  },
  data() {
    return {
      date: 'year',
      dataList: [55, 34, 57, 45, 43, 41, 35],
      categoryList: ['行政楼', '校医院', '实验楼', '3#教学楼', '4#教学楼', '图书馆'],
    };
  },
  created() {
    // this.getWaterUse()
  },
  methods: {
    async getWaterUse() {
      const params= {
        timeType: 'MONTH',
        buildId: 'ef6d4b1316684673ae110f87fcb506ae',
      }
      const resWater =await getEnergyWaterRank(params)
      console.log(resWater,'resWater');
      if(resWater.status === '1'){
        const { data} =resWater
        const {waterMap} =data
        const entries = Object.entries(waterMap);

        // 使用 sort 方法对数组进行排序
        entries.sort((a, b) => a[1] - b[1]); // 按值（value）从小到大排序

        // 如果你想要将排序后的数组转换回对象，可以使用 Object.fromEntries 方法
        const sortedObj = Object.fromEntries(entries);
        this.categoryList = Object.keys(sortedObj)
        const arr= Object.values(sortedObj)
        this.dataList = arr.map(ele=>ele/1000)
      }


    },
  },
};
</script>

<style scoped>
.water-info {
  pointer-events: initial;
  margin-top: 18px;
  position: relative;
}
</style>
