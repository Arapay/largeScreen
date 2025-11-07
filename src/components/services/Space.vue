<template>
  <div :class="['hx-space', `hx-space-${direction}`]" :style="spaceStyle">
    <slot />
  </div>
</template>

<script>
/**
 * props {size} number | array 间距大小 [x, y]
 * props {direction} string 间距方向  vertical | horizontal
 * props {wrap} boolean 是否自动换行，仅在 horizontal 时有效
 */

export default {
  name: 'Space',
  props: {
    direction: {
      type: String,
      default: 'horizontal',
    },
    size: {
      type: [Number, Array],
      default: 8,
    },
    wrap: {
      type: Boolean,
    },
  },
  data() {
    return {
      spaceStyle: {
        gap: '8px',
      },
    };
  },
  mounted() {
    const { size, wrap } = this;
    if (wrap) this.spaceStyle.flexWrap = 'wrap';
    if (size) {
      if (size.constructor == Array) {
        const ary = size.map((o) => `${o}px`);
        this.spaceStyle.gap = ary.join(' ');
      } else {
        this.spaceStyle.gap = `${size}px`;
      }
    }
  },
};
</script>

<style lang="scss" scoped>
.hx-space {
  margin: 5px 10px;
  display: flex;
  justify-content: space-between;
  width: 100%;

  &-vertical {
    flex-direction: column;
  }

  &-item {
    overflow: hidden;
  }
}
</style>
