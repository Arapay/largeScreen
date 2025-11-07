<template>
  <Dialog :visible="visible" title="消防告警提醒" width="890px" @close="visible = false">
    <template #headTools>
      <ElButton class="init-order" type="primary" size="large">发起工单</ElButton>
    </template>
    <div class="alert-info">
      <p>告警地点: <span>办公室三楼会议室</span></p>
      <p>告警内容: <span>烟雾传感器告警</span></p>
      <p>告警时间: <span>2023-09-01 14:30:30</span></p>
      <p>告警登记: <span>严重告警</span></p>
    </div>
    <div class="video">Video</div>
  </Dialog>
</template>
<script setup>
import Dialog from '@/components/Dialog.vue';
import { ElButton } from 'element-plus';
import { ref } from 'vue';
const visible = ref(true);
</script>
<style lang="scss" scoped>
.init-order {
  font-size: 28px;
  height: 50px;
}

.alert-info {
  display: flex;
  flex-wrap: wrap;
  padding: 15px 27px;

  p {
    width: 50%;
    font-size: 28px;
    line-height: 60px;
  }
}

.video {
  height: 480px;
  margin: 0 27px 27px;
  background: #ff0;
}
</style>
