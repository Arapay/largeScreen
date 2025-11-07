<template>
  <!-- Teleport 组件挂载的目标元素（to属性指向元素）必须已存在，否则会挂载失败导致报错 -->
  <Teleport v-if="visible" to="#scaleBox">
    <div class="shadow" />
    <div class="dialog" :style="style">
      <div class="header">
        <span class="title">{{ props.title }}</span>
        <div class="headTools">
          <slot name="headTools" />
        </div>
        <span class="close" @click="emits('close')">×</span>
      </div>
      <div class="body">
        <slot />
      </div>
    </div>
  </Teleport>
</template>
<script setup>
import { computed } from 'vue';

const emits = defineEmits(['close']);

const props = defineProps({
  title: {
    type: String,
    default: '消息',
  },
  width: {
    type: [Number, String],
    default: '50%',
  },
  visible: {
    type: Boolean,
    default: false,
  },
});

const style = computed(() => {
  return {
    width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  };
});
</script>
<style lang="scss" scoped>
.shadow {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.dialog {
  position: fixed;
  background: #fff;
  z-index: 2;
  pointer-events: initial;
  left: 50%;
  top: 50%;
  transform: translateX(-50%) translateY(-50%);
  background: rgba(6, 22, 35, 0.8);
  border: 2px solid #1da1fd;

  .header {
    margin: 7px 8px;
    height: 72px;
    background-color: #193f62;
    border: 2px solid #1da1fd;
    font-size: 32px;
    display: flex;
    align-items: center;
    padding: 0 25px;

    .title {
      display: inline-block;
      font-size: 32px;
    }

    .headTools {
      display: flex;
      padding: 0 42px;
      width: 0;
      flex: 1;
      justify-content: flex-end;
    }

    .close {
      cursor: pointer;
      font-size: 52px;
      text-align: center;
      margin-top: -10px;

      &:hover {
        color: #1da1fd !important;
      }
    }
  }

  .body {
    margin: 7px 8px;
  }
}
</style>
