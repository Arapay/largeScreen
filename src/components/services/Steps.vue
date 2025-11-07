<script setup>
import { onMounted, ref, computed, getCurrentInstance } from 'vue';
const props = defineProps({
  position: {
    type: String,
    default: 'left',
  },
  height: {
    type: String,
    default: '80px',
  },
  steps: {
    type: [String, Number, Object],
    default: '',
  },
  list: {
    type: Array,
    default: () => [],
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  lineColor: {
    type: String,
    default: '',
  },
});

const styles = computed(() => {
  const styles = {
    height: props.height,
  };

  if (props.position == 'right') {
    styles.flexDirection = 'row-reverse';
  }

  return styles;
});

const isFirst = computed(() => {
  if (props.list.findIndex((r) => r == props.steps) == 0) {
    return { opacity: 0 };
  }
  return {};
});
const isLast = computed(() => {
  // console.log('----', list.length)
  if (
    props.list.findIndex((r) => r == props.steps) == props.list.length - 1 ||
    props.list.findIndex((r) => r.fullName == props.steps.fullName) == props.list.length - 1
  ) {
    return { opacity: 0 };
  }
  return {};
});
</script>

<template>
  <div class="qx-steps" :class="isActive ? 'isActive' : ''" :style="styles">
    <div class="qx-steps__title">
      <slot />
    </div>
    <div ref="floorBlock" class="qx-steps__main">
      <div :style="isFirst" class="line__top line" />
      <slot name="dot">
        <div class="dot" :class="isActive ? 'isActive' : ''">
          <div class="dot__inner" />
        </div>
      </slot>
      <div :style="isLast" class="line__bottom line" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.qx-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  &.isActive {
    background: url('@/assets/images/floor.png') no-repeat left/90% 90%;
  }

  // .qx-steps__title {
  //   padding: 18px 14px 18px 45px;
  //   flex: 1 ;
  //   box-sizing: content-box;
  // }
  .qx-steps__main {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .line__top,
    .line__bottom {
      width: 3px;
      flex: 1;
      background-color: rgba(246, 246, 246, 0.3);
    }
    .dot {
      padding: 3px;
      border: 2px solid transparent;
      border-radius: 50%;
      .dot__inner {
        height: 16px;
        width: 16px;
        background-color: #f6f6f6;
        border-radius: 50%;
      }
      &.isActive {
        background-color: transparent;
        border: 2px solid rgba(2, 178, 255, 1);
        .dot__inner {
          background-color: rgba(2, 178, 255, 1);
        }
      }
    }
  }
}
</style>
