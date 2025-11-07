<template>
  <div class="warn_item" @click="goTo">
    <div class="item">
      <img :src="alertTypes[status].img" alt="" class="item_img" />
      <span class="item_title">{{ title }}</span>
      <span class="item_time">{{ date }}</span>
      <div :style="{ clear: 'both' }" />
    </div>
    <p class="content">{{ content }}</p>
  </div>
</template>

<script>
import warnLevel3 from '@/assets/project/icon_14.png';
import warnLevel2 from '@/assets/project/icon_15.png';
import warnLevel1 from '@/assets/project/icon_12.png';
import warnLevel0 from '@/assets/project/icon_13.png';
export default {
  name: 'WarnItemInfo',
  props: {
    status: {
      type: String,
      default: 'critical',
    },
    title: {
      type: String,
      default: '火灾告警',
    },
    date: {
      type: String,
      default: '2021-09-21',
    },
    content: {
      type: String,
      default: '南围墙发生周界防护告警',
    },
  },
  emits: ['goTo'],
  data() {
    return {
      alertTypes: {
        critical: { code: 'critical', name: '严重', img: warnLevel3 },
        important: { code: 'important', name: '重要', img: warnLevel2 },
        normal: { code: 'normal', name: '一般', img: warnLevel1 },
        notice: { code: 'notice', name: '提示', img: warnLevel0 },
      },
    };
  },
  methods: {
    goTo() {
      this.$emit('goTo');
    },
  },
};
</script>

<style lang="scss" scoped>
.warn_item {
  width: 100%;
  height: 109px;
  background: rgba(41, 68, 105, 0.3);
  overflow: hidden;
  cursor: pointer;
  margin-bottom: 20px;
  .item {
    margin: 18px 0;
    .item_img {
      width: 32px;
      height: 32px;
      margin: 0 16px;
    }
    .item_title {
      color: #ffffff;
      font-size: 28px;
    }
    .item_time {
      color: #ffffff;
      float: right;
      margin-right: 15px;
      font-size: 28px;
      opacity: 0.45;
    }
  }
  .content {
    width: 90%;
    height: 24px;
    font-size: 24px;
    opacity: 0.45;
    color: #ffffff;
    margin-left: 62px;
  }
}
</style>
