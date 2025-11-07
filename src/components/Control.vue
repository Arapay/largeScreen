<template>
  <div
    style="
      position: fixed;
      left: 50%;
      top: 100px;
      z-index: 1111;
      transform: translateX(-50%);
      pointer-events: initial;
      display: flex;
      justify-content: center;
    "
  >
    <el-button type="primary" @mousedown="interaction('MoveUp', 1)">上</el-button>
    <el-button type="primary" @mousedown="interaction('MoveUp', -1)">下</el-button>
    <el-button type="primary" @mousedown="() => interaction('MoveForward', 1)">前</el-button>
    <el-button type="primary" @mousedown="interaction('MoveForward', -1)">后</el-button>
    <el-button type="primary" @mousedown="interaction('MoveRight', -1)">左</el-button>
    <el-button type="primary" @mousedown="interaction('MoveRight', 1)">右</el-button>
    <el-button type="primary" @mousedown="interaction('TurnRate', 1)">左转</el-button>
    <el-button type="primary" @mousedown="interaction('TurnRate', -1)">右转</el-button>
    <el-button type="primary" @mousedown="interaction('ZoomIn')">镜头推进</el-button>
    <el-button type="primary" @mousedown="interaction('ZoomOut')">镜头拉远</el-button>
  </div>
</template>
<script setup>
import { api_send } from '@/utils/uePlayer/litAPI';
import { ref } from 'vue';
const interval = ref(null);
const isPress = ref(false);
const interaction = (name, value) => {
  isPress.value = true;
  interval.value && clearInterval(interval.value);
  interval.value = setInterval(() => {
    api_send(name, { value });
  }, 10);
};

document.addEventListener('mouseup', () => {
  if (isPress.value) {
    clearInterval(interval.value);
    isPress.value = false;
  }
});
</script>
<style lang="scss" scoped />
