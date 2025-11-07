<!-- 回放时间选择 -->
<template>
  <Space :size="10">
    <el-date-picker v-model="begintime" type="datetime" :style="pickerStyle" placeholder="起始日期时间" />
    <el-date-picker v-model="endtime" type="datetime" :style="pickerStyle" placeholder="结束日期时间" />
    <button class="hx-btn hx-btn-primary" @click="sendRang">确定</button>
    <button class="hx-btn hx-btn-primary" @click="backToLive">取消</button>
  </Space>
</template>

<script>
import Space from '@/components/services/Space.vue';
import EventBus from '@/utils/EventBus';

export default {
  name: 'FormVideo',
  components: { Space },
  props: {
    pickerStyle: {
      type: Object,
      default: () => {
        return {
          width: '315px',
        };
      },
    },
  },
  data() {
    return {
      begintime: new Date(),
      endtime: new Date(),
    };
  },
  methods: {
    backToLive() {
      EventBus.$emit('backToLive');
    },
    sendRang() {
      const { begintime, endtime } = this;
      EventBus.$emit('queryVideo', {
        begintime: this.formatH5sTime(begintime),
        endtime: this.formatH5sTime(endtime),
      });
    },
    formatH5sTime(date) {
      const year = date.getFullYear();
      const month = this.fixZero(date.getMonth() + 1);
      const day = this.fixZero(date.getDate());
      const hours = this.fixZero(date.getHours());
      const minutes = this.fixZero(date.getMinutes());
      const seconds = this.fixZero(date.getSeconds());
      return `${year}-${month}-${day}T${hours}${minutes}${seconds}+08`;
    },
    fixZero(data) {
      return data < 10 ? `0${data}` : `${data}`;
    },
  },
};
</script>
