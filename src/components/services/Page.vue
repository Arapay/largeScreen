/** * 分页组件 * total 数据总数 默认100 * page 展示页数 默认展示5页 * pageSize 10默认展示10条 **/

<template>
  <div class="page_wrap">
    <ul class="page_list">
      <li>
        <button class="next_pre" :disabled="active <= 1" @click="pre">&lt;</button>
      </li>
      <li v-for="item in showPage" :key="item" :class="{ selected: active == item }" @click="handel(item)">
        {{ item }}
      </li>
      <li>
        <button class="next_pre" :disabled="active >= pageTotal" @click="next">></button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'Page',
  props: {
    total: {
      type: Number,
      default: 100,
    },
    page: {
      type: Number,
      default: 5,
    },
    pageSize: {
      type: Number,
      default: 10,
    },
  },
  emits: ['page'],
  data() {
    return {
      active: 1,
    };
  },
  computed: {
    pageTotal() {
      return Math.ceil(this.total / this.pageSize);
    },
    showPage() {
      return this.getShowPage();
    },
  },
  methods: {
    getShowPage() {
      let left = 1;
      let right = this.pageTotal;
      const arr = [];
      if (this.pageTotal >= this.page) {
        if (this.active < 2) {
          left = 1;
          right = this.page;
        } else {
          if (this.pageTotal - this.active >= 4) {
            left = this.active - 1;
            right = left + (this.page - 1);
          } else {
            right = this.pageTotal;
            left = this.pageTotal - (this.page - 1);
          }
        }
      }
      while (left <= right) {
        arr.push(left);
        left++;
      }
      return arr;
    },
    handel(item) {
      this.active = item;
      this.$emit('page', this.active);
    },
    pre() {
      this.active--;
      this.$emit('page', this.active);
    },
    next() {
      this.active++;
      this.$emit('page', this.active);
    },
  },
};
</script>
<style lang="scss" scoped>
.page_wrap {
  width: 100%;
  height: 56px;
  display: flex;
  justify-content: center;
  z-index: 9999;
  .page_list {
    width: 460px;
    height: 56px;
    display: flex;
    justify-content: center;
    li {
      pointer-events: initial;
      float: left;
      width: 56px;
      height: 56px;
      text-align: center;
      line-height: 56px;
      background: rgba(43, 80, 101, 0.25);
      border-radius: 8px;
      color: #ffffff;
      font-size: 24px;
      margin-right: 8px;
      cursor: pointer;
      &.selected {
        background: #1576c1;
      }
      .next_pre {
        border: 0;
        outline: none;
        background-color: transparent;
        border-radius: 8px;
        width: 56px;
        height: 56px;
        color: #ffffff;
        font-size: 24px;
        cursor: pointer;
        &:disabled {
          cursor: no-drop;
        }
      }
    }
  }
}
</style>
