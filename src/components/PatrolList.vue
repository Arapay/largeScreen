<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import PatrolInfo from '@/components/services/PatrolInfo.vue';
import moment from 'dayjs';
export default {
  name: 'PatrolList',
  components: { ModuleBox, PatrolInfo },
  data() {
    return {
      text: '总任务',
      value1: [],
      orgData: [],
      form: {
        startTime: '',
        endTime: '',
      },
      onename: '已完成',
      twoname: '未完成',
      detailData: [
        { state: '已处理', warn: '日常安全巡检', content: '日计划', date: '2022-05-21 12:21:12', person: '张三' },
        { state: '已处理', warn: '日常安全巡检', content: '周计划', date: '2022-05-21 12:21:12', person: '张三' },
        { state: '未处理', warn: '日常安全巡检', content: '日计划', date: '2022-05-21 12:21:12', person: '张三' },
        { state: '未处理', warn: '日常安全巡检', content: '周计划', date: '2022-05-21 12:21:12', person: '张三' },
        { state: '处理中', warn: '日常安全巡检', content: '日计划', date: '2022-02-21 12:21:12', person: '张三' },
        { state: '已处理', warn: '日常安全巡检', content: '周计划', date: '2022-05-21 12:21:12', person: '张三' },
      ],
    };
  },
  mounted() {
    this.orgData = this.detailData;
  },
  methods: {
    handlerClear(a) {
      if (a == null) {
        console.log(a);
        this.form.startTime = '';
        this.form.endTime = '';
      }
      if (a != null) {
        return;
      }
      this.onSubmit();
    },
    onSubmit() {
      const { form, value1, orgData } = this;
      let { detailData } = this;
      detailData = [];
      if (value1) {
        if (value1[0] && value1[1]) {
          this.form.startTime = moment(value1[0]).format('YYYY-MM-DD HH:mm:ss');
          this.form.endTime = moment(value1[1]).format('YYYY-MM-DD HH:mm:ss');
        }
      }
      const { startTime, endTime } = form;
      detailData = orgData.filter((r) => {
        if (startTime && endTime && r.date >= startTime && r.date <= endTime) {
          return r;
        } else if (!startTime && !endTime) {
          return r;
        }
      });
      this.detailData = detailData;
    },
    change(data) {},
  },
};
</script>
<template>
  <ModuleBox title="巡查单列表" width="100%" height="1260px">
    <div class="parking-container">
      <!-- <el-form :model="form" :inline="true" label-width="100%"> -->
      <el-date-picker
        v-model="value1"
        type="datetimerange"
        range-separator="To"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        @change="handlerClear"
      />
      <el-button type="primary" @click="onSubmit">查询</el-button>
      <!-- </el-form> -->
    </div>
    <div class="FireWarn-warp">
      <PatrolInfo
        v-for="(item, index) in detailData"
        :key="index"
        :status="item.state"
        :time="item.date"
        :person="item.person"
        :name="item.warn"
        :content="item.content"
      />
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.parking-container {
  pointer-events: auto;
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
  align-items: center;
  :deep(.el-range-editor) {
    width: 70%;
    height: 64px;
    background: none;
    margin-right: 14px;
    border: 2px #227bcd solid;

    .el-range-input {
      font-size: 24px;
      color: #fff;
    }
  }
  .el-button {
    width: 15%;
    height: 64px;
    background-color: #227bcd;
    font-size: 24px;
    border: none;
    border-radius: 8px;
  }
}
.FireWarn-warp {
  margin-top: 30px;
}
</style>
