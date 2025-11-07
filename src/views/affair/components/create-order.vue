<template>
  <Dialog :visible="visible" title="发起工单" width="890px" @close="visible = false">
    <ElForm :model="formData" label-width="180px" style="margin: 30px 0">
      <ElFormItem label="报修类型">
        <ElSelect v-model="formData.repairType" :teleported="false" placeholder="请选择">
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
        </ElSelect>
      </ElFormItem>
      <ElFormItem label="资产信息">
        <ElSelect v-model="formData.fixedAssetsId" :teleported="false" placeholder="请选择">
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
        </ElSelect>
      </ElFormItem>
      <ElFormItem label="空间位置">
        <ElSelect v-model="formData.spaceId" :teleported="false" placeholder="请选择">
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
          <ElOption label="类型" value="1" />
        </ElSelect>
      </ElFormItem>
      <ElFormItem label="报修描述">
        <ElInput v-model="formData.remarks" placeholder="请输入" :rows="4" type="textarea" />
      </ElFormItem>
    </ElForm>
    <div class="buttons">
      <ElButton type="primary">提交</ElButton>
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

:deep(.el-input__wrapper) {
  width: 618px;
  height: 64px;
  background: #091c2e;
  border: 2px solid #1a69a0;

  input {
    border: none !important;
  }
}

:deep(.el-textarea) {
  width: 618px;

  .el-textarea__inner {
    font-size: 28px;
    background-color: #091c2e;
    border: 2px solid #1a69a0;
    color: #fff;
  }
}

:deep(.el-select) {
  .el-popper {
    border: 2px solid #1a69a0;

    &.is-light {
      background: #091c2e;

      .el-popper__arrow::before {
        border: 2px solid #1a69a0;
        background: #091c2e;
        width: 20px;
        height: 20px;
        top: -11px;
      }

      .el-select-dropdown__item {
        height: 54px;
        line-height: 54px;
        font-size: 28px;

        &.hover,
        &:hover {
          background-color: #1b4a76;
        }
      }
    }
  }
}
</style>
