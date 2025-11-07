<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import BarChartTL from '@/components/services/BarChartTL.vue';
import {getEnergyElecRank} from '@/api/energy.js'
export default {
  name: 'Index',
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
  watch: {},
  created() {
    // this.getElecUse()
  },
  methods: {
     async getElecUse() {
      const params= {
        timeType: 'MONTH',
        buildId: 'ef6d4b1316684673ae110f87fcb506ae',
      }
      const resElec =await getEnergyElecRank(params)
      console.log(resElec,'resElec');
      if(resElec.status === '1'){
        const { data} =resElec
        const {elecMap} =data
        // 将对象转换为包含键值对的数组
        const entries = Object.entries(elecMap);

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
<template>
  <ModuleBox title="企业用电排名" height="420px" class="module-box">
    <BarChartTL class="ele-info" :data="dataList" :category-data="categoryList" :unit="'(kwh)'" style="height:400px"/>
  </ModuleBox>
</template>

<style scoped>
.module-box {
  margin-top: 110px;
}
.ele-info {
  pointer-events: none;
  margin-top: 20px;
  position: relative;
}
</style>
