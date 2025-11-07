<template>
  <Dialog :visible="visible" title="工单详情" width="890px" @close="visible = false">
    <ElForm :model="formData" label-position="left" label-width="200px" style="margin: 30px">
      <ElFormItem label="报修修类型">
        <p class="item-text">消防告警</p>
      </ElFormItem>
      <ElFormItem label="资产信息">
        <p class="item-text">13楼01号消防资产</p>
      </ElFormItem>
      <ElFormItem label="空间位置">
        <p class="item-text">皖能大厦13楼</p>
      </ElFormItem>
      <ElFormItem label="报修描述">
        <p class="item-text">消防告警</p>
      </ElFormItem>
      <ElFormItem label="工单状态">
        <p class="item-text" style="color: #15faa6">已完成</p>
      </ElFormItem>
      <ElFormItem label="维修人">
        <p class="item-text">张三</p>
      </ElFormItem>
      <ElFormItem label="维修电话">
        <p class="item-text">13302313354</p>
      </ElFormItem>
      <ElFormItem label="维修时间">
        <p class="item-text">09.01 13:20</p>
      </ElFormItem>
      <ElFormItem label="维修描述">
        <p class="item-text">故障零部件已更换好，目前功能完好， 可正常使用</p>
      </ElFormItem>
    </ElForm>
    <div class="buttons">
      <ElButton type="primary">工单确认</ElButton>
      <ElButton class="cancel" @click="visible = false">取消</ElButton>
    </div>
  </Dialog>
</template>
<script setup>
import Dialog from '@/components/Dialog.vue';
import { ref, h } from 'vue';
import { ElButton } from 'element-plus';

const visible = ref(false);

const formData = ref({
  repairType: '',
  fixedAssetsId: '',
  spaceId: '',
  remarks: '',
});
</script>
<style lang="scss" scoped>
.buttons {
  display: flex;
  justify-content: center;
  margin: 30px;

  :deep(.el-button) {
    font-size: 28px;
    width: 168px;
    border-radius: 4px;
    height: 64px;
    border-width: 2px;

    &.cancel {
      background-color: #091c2e;

      &:hover {
        background-color: #1b4a76;
      }
    }
  }
}

.item-text {
  font-size: 28px;
  line-height: 40px;
}

:deep(.el-form-item__label) {
  height: 64px;
  line-height: 64px;
}
</style>
