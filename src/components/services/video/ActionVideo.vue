<!-- 摄像头操作 -->
<template>
  <Space :size="10">
    <button v-if="showPlayback" class="hx-btn hx-btn-watch hx-btn-small" @click="playback">录像回看</button>
    <button v-if="showAddCustom" v-show="custom" class="hx-btn hx-btn-add hx-btn-small" @click="handleAddCustom">
      加入自选区
    </button>
  </Space>
</template>

<script>
import Space from '@/components/services/Space.vue';
import EventBus from '@/utils/EventBus';

export default {
  components: { Space },
  props: {
    custom: {
      type: Boolean,
      default: true,
    },
    showAddCustom: {
      type: Boolean,
      default: true,
    },
    showPlayback: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['addToCustom'],
  methods: {
    handleAddCustom() {
      this.$emit('addToCustom');
    },
    playback() {
      // 打开时间段
      EventBus.$emit('openVideoRang');
    },
  },
};
</script>
