<script setup>
import ModuleBox from "@/components/libs/ModuleBox.vue"
import PieCharts from './libs/PieCharts.vue'
import { reactive } from 'vue'

const dataConfig = reactive({
  data: [
    { value: 1048, name: '闲置', proportion: 0.36 },
    { value: 735, name: '在用', proportion: 0.20 },
    { value: 580, name: '维修中', proportion: 0.16 },
    { value: 484, name: '调拨中', proportion: 0.10 },
    { value: 300, name: '报废', proportion: 0.09 },
    { value: 300, name: '其他', proportion: 0.09 }
  ],
  legendFormatter: function(name) {
    const data = dataConfig.data.find(v => v.name === name)
    return ` ${name}  |  ${data.proportion * 100}%   ${data.value}`
  }
})
</script>
<template>
    <ModuleBox title="资产维保统计">
      <PieCharts :data-config="dataConfig" />
    </ModuleBox>
</template>
<style lang='scss' scoped>
</style>
