<script setup>
import { onMounted, ref, watch } from 'vue';

const props = defineProps({
  with: {
    type: String,
    default: '100%',
  },
  height: {
    type: String,
    default: '36px',
  },
  buttons: {
    type: Array,
    default: () => [
      {
        name: '按钮',
        value: '1',
      },
    ],
    required: true,
  },
  active: {
    type: String,
    default: '1',
  },
});

const activeValue = ref(props.active);

function onclick(e, v) {
  activeValue.value = v;
  emit('update:value', v);
  emit('on-change', v);
}

defineExpose({
  activeValue,
});

const emit = defineEmits(['update:value', 'on-change']);

watch(
  () => props.active,
  (v) => {
    activeValue.value = v;
  },
);

watch(
  () => activeValue.value,
  (v) => {
    emit('update:value', v);
  },
);

onMounted(() => {
  if (props.buttons.findIndex((item) => item.value === activeValue.value) < 0) {
    activeValue.value = props.buttons[0].value;
  }
});
</script>
<template>
  <div class="module-buttons">
    <span
      v-for="item in props.buttons"
      :key="item.value"
      :class="{ active: item.value === activeValue }"
      :style="{ width: props.with, height: props.height }"
      @click="onclick($event, item.value)"
    >
      {{ item.name }}
    </span>
  </div>
</template>
<style lang="scss" scoped>
.module-buttons {
  display: inline-flex;
  pointer-events: initial;
  border: 1px solid #1576c1;
  border-radius: v-bind('props.height');
  overflow: hidden;
  span {
    font-size: 24px;
    flex: 1;
    width: 0;
    height: 100%;
    border-left: 1px solid #1576c1;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &.active {
      background: linear-gradient(180deg, #039cde 0%, #06294b 100%);
    }
  }
}
</style>
