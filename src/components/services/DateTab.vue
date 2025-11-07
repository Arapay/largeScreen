<template>
  <div class="date-tab">
    <span v-for="date in dateList" :key="date.value" :class="{ active: active === date.value }" @click="onClick(date)">
      {{ date.text }}
    </span>
  </div>
</template>
<script>
export default {
  name: 'DateTab',
  props: {
    value: {
      type: String,
      default: 'year',
    },
  },
  emits: ['input', 'on-change'],
  data() {
    return {
      active: 'year',
      dateList: [
        {
          text: '年',
          value: 'year',
        },
        {
          text: '月',
          value: 'month',
        },
        {
          text: '周',
          value: 'week',
        },
      ],
    };
  },
  watch: {
    value: {
      handler(newValue) {
        this.active = newValue;
      },
      immediate: true,
    },
  },
  methods: {
    onClick(date) {
      this.active = date.value;
      this.$emit('input', date.value);
      this.$emit('on-change', date.value);
    },
  },
};
</script>
<style lang="scss" scoped>
.date-tab {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
  pointer-events: initial;
  span {
    width: 70px;
    height: 48px;
    border: 2px solid #bfbfbf;
    text-align: center;
    color: #ffffff;
    font-size: 28px;
    line-height: 44px;
    cursor: pointer;
    &:first-child {
      border-radius: 4px 0px 0px 4px;
    }
    &.active {
      background: rgba(10, 25, 49, 0.3);
      border-color: #6eccfc;
      color: #6eccfc;
      font-weight: 400;
    }
    &:hover {
      color: #6eccfc;
    }
  }
}
</style>
