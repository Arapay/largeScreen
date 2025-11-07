<template>
  <div v-if="visible" ref="dragVideo" class="video-frame" draggable="true" @dragstart="dragstart" @dragend="dragend">
    <div class="video-frame-content">
      <wsPlayer v-if="isWsPlayBack" ref="wsPlayer" :video-url="videoData.ws_flv" />
      <img
        v-show="isDragging"
        ref="dragImage"
        style="width: 60px; height: 60px; position: fixed; left: -50%"
        src="@/assets/images/drag.svg"
      />
    </div>
  </div>
</template>

<script>
import wsPlayer from '@/components/services/video/wsPlayer'; // ws摄像头

export default {
  name: 'DragVideo',
  components: { wsPlayer },
  props: {
    videoData: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      visible: false,
      isDragging: false,
      data: {},
      name: '',
      isWsPlayBack: true,
    };
  },
  methods: {
    go2playBack() {
      this.isWsPlayBack = false;
    },
    go2live() {
      this.isWsPlayBack = true;
    },
    dragstart(e) {
      e.dataTransfer.setDragImage(this.$refs.dragImage, 45, 45);
      this.isDragging = true;
      const data = this.videoData;
      e.dataTransfer.setData('configData', JSON.stringify(data));
    },
    dragend() {
      this.isDragging = false;
    },
    show(data) {
      this.visible = true;
    },
    updatePlayerDomSize() {
      this.$nextTick(() => {
        this.$refs.wsPlayer.updatePlayerDomSize();
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.video-frame {
  height: 100%;
  pointer-events: initial;
  &-content {
    width: 100%;
    height: 100%;
    position: relative;
  }
}
</style>
