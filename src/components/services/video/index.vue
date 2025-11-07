<!--
  播放器使用：
  1.	切换播放器
    使用播放器时，所有的播放器都单独封装，并集中封装在DragVideo中
  2.	播放参数
    所有的播放器都是封装在 DragVideo 中，由VideoData 统一传递到不同的播放器中
    由于不同的播放器的播放方式不尽相同，需要对不同的播放器传递不同的，参数
    例如：lingshi播放器需要的是token，而ws和rtc的播放器需要的是播放链接
 -->
<template>
  <ModelBox
    ref="hx-model"
    :model-style="screenStyle"
    :body-style="{
      padding: 0,
    }"
    :mask="enableMask"
    @close="close"
  >
    <wsPlayBack v-show="wsPlayBack" :name="name" :device-id="videoData.deviceId" :channel-id="videoData.channelId" />
    <div v-show="!wsPlayBack" class="video-model" :class="{ isfullScreen: fullScreen }">
      <div class="video-model-header">
        <div class="name">{{ name }}</div>
        <div style="flex: 1 1 0%" />
        <ActionVideo :show-playback="showPlayback" @add-to-custom="handleAddToCustom" />
        <i class="iconfont icon-guanbi1" @click="close" />
      </div>
      <div v-if="formVisible" class="video-model-form">
        <FormVideo :picker-style="{ width: '372px' }" />
      </div>
      <div ref="wapper" class="video-model-wapper">
        <DragVideo v-show="showLiveOrVideo === 'live'" ref="video" :video-data="videoData" />
      </div>

      <!-- <span
        v-if="screenIconVisible"
        :class="['font-screen', fullScreen ? 'font-screen-full' : 'font-screen-small']"
        @click="onScreen"
      >
        <i v-if="fullScreen" class="iconfont icon-screen">&#xe6aa;</i>
        <i v-else class="iconfont icon-screen">&#xe619;</i>
      </span> -->
    </div>
  </ModelBox>
</template>

<script>
/**
 * close 对外暴露的关闭事件
 * onScreen 放大缩小视频窗口
 */

import ModelBox from '@/components/services/ModelBox.vue';
import DragVideo from '@/components/services/video/DragVideo';
import ActionVideo from '@/components/services/video/ActionVideo';
import FormVideo from '@/components/services/video/FormVideo';
import wsPlayBack from '@/components/services/video/wsPlayBack';
import EventBus from '@/utils/EventBus';

export default {
  components: {
    ModelBox,
    ActionVideo,
    FormVideo,
    DragVideo,
    wsPlayBack,
  },
  props: {
    enableMask: {
      type: Boolean,
      default: false,
    },
    showPlayback: {
      type: Boolean,
      default: false,
    },
    videoData: {
      type: Object,
      default: () => {},
    },
  },
  emits: ['close'],
  data() {
    return {
      showLiveOrVideo: 'live',
      fullScreen: false,
      screenIconVisible: false,
      formVisible: false,
      wsPlayBack: false, // 控制ws回放器的显示隐藏，默认不需要修改，只有点击事件触发后通过事件修改
      name: '',
      video: {
        token: '',
        control: false,
        videoId: '',
        config: { label: '', token: '' },
      },
      replayTime: {
        begintime: new Date(),
        endtime: new Date(),
      },
    };
  },
  computed: {
    screenStyle() {
      const fullStyle = {
        width: '70%',
        left: '15%',
        top: '10%',
        marginLeft: 0,
      };
      const wsStyle = {
        width: '2600px',
        left: '30%',
        top: '20%',
        marginLeft: 0,
      };
      return this.fullScreen
        ? this.wsPlayBack
          ? wsStyle
          : fullStyle
        : { left: '50%', marginLeft: '250px', top: this.formVisible ? 'calc(20% - 80px)' : '20%' };
    },
  },
  mounted() {
    if (!this.formVisible) {
      EventBus.$on('openVideoRang', () => {
        if (this.connectType === 'lingshi') {
          this.fullScreen = true;
          this.wsPlayBack = true;
          this.$refs.video.go2playBack();
        } else {
          this.formVisible = true;
        }
      });
    }

    EventBus.$on('queryVideo', (data) => {
      this.replayTime = data;
      if (this.showLiveOrVideo === 'video') {
        this.$refs['replay'].Connect();
      } else {
        this.showLiveOrVideo = 'video';
      }
    });
    EventBus.$on('backToLive', () => {
      this.showLiveOrVideo = 'live';
      this.formVisible = false;
    });
    EventBus.$on('wsBackToLive', () => {
      this.showLiveOrVideo = 'live';
      this.formVisible = false;
      this.wsPlayBack = false;
      this.fullScreen = false;
      this.$refs.video.go2live();
    });
    window.onresize = () => {
      // this.debounce(this.$refs.video.updatePlayerDomSize(), 500)
      // setTimeout(() => {
      //   this.$refs.video.updatePlayerDomSize()
      // }, 500)
    };
  },
  methods: {
    debounce(fn, delay) {
      let timer;
      return () => {
        if (timer) {
          clearTimeout(timer);
        }
        timer = setTimeout(fn, delay);
      };
    },
    handleAddToCustom() {
      EventBus.$emit('configData', this.videoData);
    },
    show(name) {
      this.name = name;
      if (this.$refs['hx-model']) this.$refs['hx-model'].show();
      setTimeout(() => {
        if (this.$refs.video) this.$refs.video.show(this.video);
        this.screenIconVisible = true;
      }, 1000);
    },
    close() {
      this.$refs['hx-model'].close();
      this.fullScreen = false;
      this.$emit('close');
      this.formVisible = false;
      this.showLiveOrVideo = 'live';
      this.wsPlayBack = false;
    },
    onScreen() {
      this.fullScreen = !this.fullScreen;
      const toolLeft = this.$refs['hx-model'].$el.querySelector('.tool-left') || '';
      if (toolLeft) {
        toolLeft.style.transform = `scale(${this.fullScreen ? 2 : 1})`;
        toolLeft.style.right = '10%';
      }
      this.$refs.video.updatePlayerDomSize();
      this.$refs.wapper.style.height = 'calc(100% - 72px)';
    },
  },
};
</script>

<style lang="scss" scoped>
.video-model {
  height: 100%;
  padding: 7px;
  @include border($color: $border-color-model);
  background: $background-color-model;

  // 引出线
  // &::before{
  //   content: "";
  //   display: block;
  //   width: 250px;
  //   height: 100%;
  //   background: #fff;
  //   position: absolute;
  //   left: -250px;
  //   // clip-path: polygon(248px 0, 251px -1px, 1px 100%, 0 99%);
  //   clip-path: polygon(100% 50%, 39% 50%, 1% 93%, 1% 95%, 40% 50.5%, 100% 50.5%);
  //   translate: all 1s;
  // }
  &.isfullScreen {
    &::before {
      display: none;
    }
  }

  &-header {
    display: flex;
    align-items: center;
    height: 72px;
    line-height: 52px;
    padding: 10px 30px;
    margin-bottom: 7px;
    background: $background-color-model-title;
    .name {
      font-size: $size32;
      color: $font-color;
    }
  }

  &-form {
    padding: 10px 20px;
  }

  &-wapper {
    height: calc(100% - 72px);
    height: 570px;
  }
  .ws-playback-datepick {
    display: none;
    &.ws-palyback {
      display: block;
    }
  }

  i.iconfont {
    font-size: $size48;
    cursor: pointer;
    margin-left: 5px;
    vertical-align: -25px;
  }

  .font-screen {
    position: absolute;
    z-index: 6000;
    bottom: 7px;
    right: 7px;
    background: rgba(67, 67, 67, 0.8);
    width: 60px;
    height: 60px;
  }
}
</style>
