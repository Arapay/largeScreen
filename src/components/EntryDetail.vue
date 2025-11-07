<script setup>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import ModuleButtons from '@/components/libs/ModuleButtons.vue';
import Page from '@/components/services/Page.vue';
import icc_datas from '@/data/icc_datas';
import dayjs from 'dayjs';
import { computed, ref } from 'vue';

const startTime = dayjs().format('YYYY-MM-DD 00:00:00');
const endTime = dayjs().format('YYYY-MM-DD 23:59:59');

const page = ref(1);
const pageSize = ref(20);
const activePassType = ref('in');
const carInList = ref([]);
const carOutList = ref([]);

function onRowClick(row) {
  console.log(row);
}

function changePage(v) {
  console.log(v);
  page.value = v;
}

function onStatusChange(v) {
  console.log(v);
  activePassType.value = v;
}

const carInoutList = computed(() => {
  if (activePassType.value === 'in') {
    return carInList.value;
  } else {
    return carOutList.value;
  }
});

const list = computed(() => {
  return carInoutList.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value);
});

// 匹配IP地址
const ipReg = /([0,1]?\d{1,2}|2([0-4][0-9]|5[0-5]))(\.([0,1]?\d{1,2}|2([0-4][0-9]|5[0-5]))){3}_/;

async function getCarInoutList() {
  const data = {
    pageSize: 1000,
    enterTimeStrLeft: startTime,
    enterTimeStrRight: endTime,
    exitTimeStrLeft: startTime,
    exitTimeStrRight: endTime,
  };
  const res = await icc_datas.getData('getCarInoutData', data);

  carInList.value = JSON.parse(JSON.stringify(res.pageData)).filter((item) => {
    item['time'] = item.enterTimeStr;
    item['gateName'] = item.enterSluiceDevChnname?.replace(ipReg, '');
    item['carNum'] = item.carNum || '人工放行';
    item['img'] = item.originalPicPathEnter;
    item['type'] = '进';
    return item.enterSluiceDevChnname;
  });

  carOutList.value = JSON.parse(JSON.stringify(res.pageData)).filter((item) => {
    item['time'] = item.exitTimeStr;
    item['gateName'] = item.exitSluiceDevChnname?.replace(ipReg, '');
    item['carNum'] = item.carNum || '人工放行';
    item['img'] = item.originalPicPathExit;
    item['type'] = '出';
    return item.exitSluiceDevChnname;
  });
}

const buttons = [
  {
    name: '进',
    value: 'in',
  },
  {
    name: '出',
    value: 'out',
  },
];

getCarInoutList();
</script>
<template>
  <ModuleBox title="车辆出入明细" height="690px" width="100%">
    <div style="text-align: center">
      <ModuleButtons
        style="margin: 40px auto 20px"
        with="100px"
        :buttons="buttons"
        :active="activePassType"
        @on-change="onStatusChange"
      ></ModuleButtons>
    </div>
    <el-table
      :key="activePassType"
      :data="list"
      style="width: 100%; margin-top: 20px"
      row-class-name="row_class"
      @row-click="onRowClick"
    >
      <!-- <el-table-column prop="type" label="类型">
        <template #default="scope">
          <span>{{ scope.row.type }}</span>
        </template>
      </el-table-column> -->
      <el-table-column prop="carNum" label="车牌" width="200" />
      <el-table-column prop="gateName" label="通道" width="220" show-overflow-tooltip />
      <el-table-column prop="time" label="时间" />
    </el-table>
    <Page
      v-show="carInoutList.length > pageSize"
      ws-id="车辆进出记录"
      style="margin-top: 30px"
      :total="carInoutList.length"
      :page-size="pageSize"
      @page="changePage"
    />
  </ModuleBox>
</template>
<style lang="scss">
:deep(.el-picker-panel) {
  transform: scale(0.39);
}
</style>
<style lang="scss" scoped>
:deep(.el-table) {
  --el-table-border-color: transparent;
  .row_class {
    pointer-events: initial;
    cursor: pointer;
    height: 56px;
    &:nth-child(odd) {
      background-color: rgba($color: #1a549b, $alpha: 0.2) !important;
    }
    &:hover {
      background-color: rgba($color: #1a549b, $alpha: 0.2) !important;
    }
    .cell {
      font-size: 24px;
    }
  }
  .el-popper {
    span {
      font-size: 26px;
    }
  }
}

.entry-container {
  pointer-events: none;
  pointer-events: initial;
  //display: flex;
  margin-top: 33px;
  position: relative;
}

.car {
  display: flex;
  width: 100%;
  height: 74px;
  //overflow: hidden;
  cursor: pointer;
  margin-bottom: 30px;
  // line-height: 74px;
  padding: 5px 0px;
  color: #ffffff;

  :deep(.el-form) {
    display: flex;
    width: 100%;
    .el-form-item:first-child {
      flex-basis: 30%; /* 占据 20% 的宽度 */
    }
    .el-form-item:nth-child(2) {
      flex-basis: 50%; /* 占据 20% 的宽度 */
    }
    .el-form-item:last-child {
      flex-basis: 10%; /* 占据 20% 的宽度 */
    }
  }
  :deep(.el-input) {
    //background-color: transparent !important;
    margin-right: 10px;
    font-size: 24px;
    height: 64px;
    margin-right: 10px;

    .el-input__wrapper {
      background-color: transparent !important;
      box-shadow: none;
    }
  }
  :deep(.el-date-editor) {
    height: 64px;
    margin-right: 10px;
    //float: left;
    background-color: transparent;
    border: 2px solid #227bcd;

    .el-range-input {
      height: 64px;
      background-color: transparent;
      box-shadow: none;
      font-size: 24px;
    }
  }
  // .car-date {
  //   width: 440px;
  //   height: 64px;
  //   background-color: #092044;
  //   border: 2px solid #227bcd;
  //   font-size: 24px;
  //   margin-right: 10px;
  // }
  .el-button {
    height: 64px;
    background-color: #227bcd;
    border: none;
    border-radius: 10px;
  }
  .hx-table-pagination {
    width: 100%;
    pointer-events: initial;
    text-align: center;
    margin-top: 20px;
  }
}
</style>
