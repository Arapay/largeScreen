<template>
  <div
    ref="container"
    style="width: 100%; height: 100%; background-color: #000000; margin: 0 auto"
    @dblclick="fullscreenSwich"
  >
    <div v-if="hasControl" id="buttonsBox" class="buttons-box">
      <div class="buttons-box-left">
        <i v-if="!playing" class="el-icon-video-play" @click="playBtnClick" />
        <i v-if="playing" class="el-icon-video-pause" @click="pause" />
        <i class="stop" @click="destroy" />
        <i v-if="isNotMute" class="iconfont icon-audio-high jessibuca-btn" @click="jessibuca.mute()" />
        <i v-if="!isNotMute" class="iconfont icon-audio-mute jessibuca-btn" @click="jessibuca.cancelMute()" />
        <span v-if="isPlayback" class="slider">
          <!-- <Slider v-model="step" :scale="fullscreen ? 1 : scale" :max="duraing" :format-tooltip="playTimeFormat" @change="gbSeek(step)" /> -->
          <!-- <span>{{ startStamp | fmtTime }} / {{ endTime | fmtTime }}</span> -->
        </span>
      </div>
      <div class="buttons-box-right">
        <span style="font-size: 28px; opacity: 0.8; margin-right: 20px; width: 140px">{{ kBps }} kb/s</span>
        <!--          <i class="iconfont icon-file-record1 jessibuca-btn"></i>-->
        <!--          <i class="iconfont icon-xiangqing2 jessibuca-btn" ></i>-->
        <i class="el-icon-camera" @click="jessibuca.screenshot('截图', 'png', 0.5)" />
        <i class="el-icon-refresh-left" @click="playBtnClick" />
        <i v-if="!fullscreen" class="iconfont" @click="fullscreenSwich">&#xe619;</i>
        <i v-if="fullscreen" class="iconfont" @click="fullscreenSwich">&#xe6aa;</i>
      </div>
    </div>
  </div>
</template>

<script>
import dayjs from 'dayjs';
// import Slider from '@/components/services/slider'
import { useAppStore } from '@/store/appStore';

const { VITE_APP_VIDEO_PATH } = import.meta.env;
export default {
  name: 'Jessibuca',
  components: {
    // Slider
  },
  filters: {
    fmtTime(value) {
      return value ? value.slice(-8) : '';
    },
  },
  props: {
    videoUrl: {
      type: String,
      default: '',
    },
    error: {
      type: String,
      default: '',
    },
    hasAudio: {
      type: Boolean,
      default: false,
    },
    height: {
      type: Number,
      default: 0,
    },
    startTime: {
      // 回放开始时间
      type: String,
      default: '',
    },
    endTime: {
      // 回放结束时间
      type: String,
      default: '',
    },
    isPlayback: {
      // 是否是回放，控制是否显示el-slider
      type: Boolean,
      default: false,
    },
    streamId: {
      // 流id,用于视频回放拖拽进度使用
      type: String,
      default: '',
    },
    hasControl: {
      type: Boolean,
      default: true,
    },
    deviceId: {
      type: String,
      default: '',
    },
    channelId: {
      type: String,
      default: '',
    },
  },
  // props: ['videoUrl', 'error', 'hasAudio', 'height', 'startTime', 'endTime', 'isPlayback'],
  data() {
    return {
      jessibuca: null,
      playing: false,
      isNotMute: false,
      quieting: false,
      loaded: false, // mute
      speed: 0,
      performance: '', // 工作情况
      kBps: 0,
      btnDom: null,
      videoInfo: null,
      volume: 1,
      rotate: 0,
      vod: true, // 点播
      forceNoOffscreen: true,
      // ---------- 回放 ----------
      timer: null, // 定时器
      duraing: Math.abs(dayjs(this.endTime).diff(this.startTime, 'second')), // 总时长
      time: Math.abs(dayjs(this.endTime).diff(this.startTime, 'second')), // 剩余时间
      startStamp: '', // 当前时间戳
      step: 0, // 步长
      fullscreen: false, // 是否是全屏状态（放缩问题导致 slider拖动不跟手）
    };
  },
  computed: {
    scale() {
      return useAppStore().scale;
    },
  },
  watch: {
    videoUrl(newData, oldData) {
      this.play(newData);
    },
    immediate: true,
    time(val) {
      // console.log('time', val)
      this.getTime(val);
      this.startStamp = dayjs(this.startStamp).add(1, 'second').format('YYYY-MM-DD HH:mm:ss');
    },
  },
  mounted() {
    this.isPlayback && this.getTime(this.time);
    this.startStamp = this.startTime;
    window.onerror = (msg) => {
      // console.error(msg)
    };
    // const paramUrl = decodeURIComponent(this.$route.params.url)
    const paramUrl = 'ws://10.204.26.161:8080/live/channel3.live.flv';
    this.$nextTick(() => {
      this.updatePlayerDomSize();
      // window.onresize = () => {
      //   this.updatePlayerDomSize()
      // }
      // if (typeof (this.videoUrl) == "undefined") {
      //   this.videoUrl = paramUrl
      // }
      this.btnDom = document.getElementById('buttonsBox');
      console.log('初始化时的地址为: ' + this.videoUrl);
      this.play(this.videoUrl);
    });
  },
  beforeUnmount() {
    if (this.jessibuca) {
      this.jessibuca.destroy();
    }
    this.playing = false;
    this.loaded = false;
    this.performance = '';
  },
  methods: {
    gbSeek(val) {
      const url = `/api/playback/seek/${this.streamId}/${val}?startTime=${this.startTime}&endTime=${this.endTime}&deviceId=${this.deviceId}&channelId=${this.channelId}`;
      fetch(VITE_APP_VIDEO_PATH + url, {
        headers: {
          Authorization: '44dc9d0a-85a9-41cc-9e14-193c4ba1c480',
        },
      })
        .then((res) => res.json())
        .then((res) => {
          // console.log(res)
          const token = JSON.parse(localStorage.getItem('token')).data || '';
          const palyBackUrl = `${res?.ws_flv.replace(
            '192.168.0.70:8080',
            '124.112.64.97:3000/camera_server_url',
          )}?token=${token}`;
          this.$nextTick(() => {
            setTimeout(() => {
              this.play(palyBackUrl);
            }, 1000);
          });
        });
    },
    palyResume() {
      fetch(`${VITE_APP_VIDEO_PATH}/api/playback/resume/${this.streamId}`, {
        headers: {
          Authorization: '44dc9d0a-85a9-41cc-9e14-193c4ba1c480',
        },
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res);
        });
    },
    playTimeFormat(val) {
      // const h = parseInt(val / 3600)
      // const m = parseInt((val - h * 3600) / 60)
      // const s = parseInt(val - h * 3600 - m * 60)
      // return `00${h}`.slice(-2) + ":" + `00${m}`.slice(-2) + ":" + `00${s}`.slice(-2)
      const timeStamp = dayjs(this.startTime).unix();
      const fmtTimeStap = timeStamp + val;
      return dayjs.unix(fmtTimeStap).format('HH:mm:ss');
    },
    getTime(time) {
      this.timer && clearTimeout(this.timer);
      if (time <= 0) {
        return;
      }
      this.timer = setTimeout(() => {
        this.time--;
        // 时间步长和实际播放可能又有不同步的情况
        // this.step++
        this.getTime(this.time);
      }, 1000);
    },
    updatePlayerDomSize() {
      const dom = this.$refs.container;
      const width = dom.parentNode.clientWidth;
      console.log('width: ' + width);
      const height = (9 / 16) * width;

      // const clientHeight = Math.min(document.body.clientHeight, document.documentElement.clientHeight)
      // if (height > clientHeight) {
      //   height = clientHeight
      //   width = (16 / 9) * height
      // }

      dom.style.width = width + 'px';
      dom.style.height = height + 'px';
    },
    create() {
      const options = {};
      console.log('hasAudio  ' + this.hasAudio);

      this.jessibuca = new window.Jessibuca(
        Object.assign(
          {
            container: this.$refs.container,
            videoBuffer: 0.2, // 最大缓冲时长，单位秒
            isResize: true,
            decoder: 'static/video/jessibuca/decoder.js',
            useMSE: false,
            showBandwidth: false,
            isFlv: true,
            // text: "WVP-PRO",
            // background: "static/images/zlm-logo.png",
            loadingText: '加载中',
            hasAudio: typeof this.hasAudio == 'undefined' ? true : this.hasAudio,
            debug: false,
            supportDblclickFullscreen: false, // 是否支持屏幕的双击事件，触发全屏，取消全屏事件。
            operateBtns: {
              fullscreen: false,
              screenshot: false,
              play: false,
              audio: false,
              recorder: false,
            },
            record: 'record',
            vod: this.vod,
            forceNoOffscreen: this.forceNoOffscreen,
            isNotMute: this.isNotMute,
          },
          options,
        ),
      );

      const _this = this;
      this.jessibuca.on('load', function () {
        console.log('on load init');
      });

      this.jessibuca.on('log', function (msg) {
        console.log('on log', msg);
      });
      this.jessibuca.on('record', function (msg) {
        console.log('on record:', msg);
      });
      this.jessibuca.on('pause', function () {
        _this.playing = false;
      });
      this.jessibuca.on('play', function () {
        _this.playing = true;
      });
      this.jessibuca.on('fullscreen', function (msg) {
        console.log('on fullscreen', msg);
        _this.fullscreen = msg;
      });

      this.jessibuca.on('mute', function (msg) {
        console.log('on mute', msg);
        _this.isNotMute = !msg;
      });
      this.jessibuca.on('audioInfo', function (msg) {
        // console.log("audioInfo", msg);
      });

      this.jessibuca.on('videoInfo', function (msg) {
        // this.videoInfo = msg;
        console.log('videoInfo', msg);
      });

      this.jessibuca.on('bps', function (bps) {
        // console.log('bps', bps);
      });
      let _ts = 0;
      this.jessibuca.on('timeUpdate', function (ts) {
        // console.log('timeUpdate,old,new,timestamp', _ts, ts, ts - _ts);
        _ts = ts;
      });

      this.jessibuca.on('videoInfo', function (info) {
        console.log('videoInfo', info);
      });

      this.jessibuca.on('error', function (error) {
        console.log('error', error);
      });

      this.jessibuca.on('timeout', function () {
        console.log('timeout');
      });

      this.jessibuca.on('start', function () {
        console.log('start');
      });

      this.jessibuca.on('performance', function (performance) {
        let show = '卡顿';
        if (performance === 2) {
          show = '非常流畅';
        } else if (performance === 1) {
          show = '流畅';
        }
        _this.performance = show;
      });
      this.jessibuca.on('buffer', function (buffer) {
        // console.log('buffer', buffer);
      });

      this.jessibuca.on('stats', function (stats) {
        // console.log('stats', stats);
      });

      this.jessibuca.on('kBps', function (kBps) {
        _this.kBps = Math.round(kBps);
      });

      // 显示时间戳 PTS
      this.jessibuca.on('videoFrame', function () {});

      //
      this.jessibuca.on('metadata', function () {});
    },
    playBtnClick: function (event) {
      this.play(this.videoUrl);
    },
    play: function (url) {
      console.log(url);
      if (this.jessibuca) {
        this.destroy();
      }
      this.create();
      this.jessibuca.on('play', () => {
        this.playing = true;
        this.loaded = true;
        this.quieting = this.jessibuca.quieting;
      });
      if (this.jessibuca.hasLoaded()) {
        this.jessibuca.play(url);
      } else {
        this.jessibuca.on('load', () => {
          console.log('load 播放');
          this.jessibuca.play(url);
        });
      }
    },
    pause: function () {
      if (this.jessibuca) {
        this.jessibuca.pause();
      }
      this.playing = false;
      this.err = '';
      this.performance = '';
    },
    destroy: function () {
      if (this.jessibuca) {
        this.jessibuca.destroy();
      }
      if (document.getElementById('buttonsBox') == null) {
        this.$refs.container.appendChild(this.btnDom);
      }
      this.jessibuca = null;
      this.playing = false;
      this.err = '';
      this.performance = '';
    },
    eventcallbacK: function (type, message) {
      // console.log("player 事件回调")
      // console.log(type)
      // console.log(message)
    },
    fullscreenSwich: function () {
      const isFull = this.isFullscreen();
      this.jessibuca.setFullscreen(!isFull);
      this.fullscreen = !isFull;
    },
    isFullscreen: function () {
      return (
        document.fullscreenElement ||
        document.msFullscreenElement ||
        document.mozFullScreenElement ||
        document.webkitFullscreenElement ||
        false
      );
    },
  },
};
</script>

<style lang="scss">
.buttons-box {
  width: 100%;
  height: 58px;
  background-color: rgba(43, 51, 63, 0.7);
  position: absolute;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  align-items: center;
  left: 0;
  bottom: 0;
  user-select: none;
  z-index: 10;
  justify-content: space-between;
  .buttons-box-left {
    display: flex;
    flex: 1;
    i {
      margin: 0 0 0 20px;
      line-height: 58px;
      font-size: 42px;
      cursor: pointer;
      &.stop {
        display: flex;
        align-items: center;
        cursor: pointer;
        &::before {
          content: '';
          width: 30px;
          height: 30px;
          background-color: #fff;
        }
      }
    }
    .slider {
      display: flex;
      align-items: center;
      flex: 1;
      .el-slider {
        width: 98%;
        .el-slider__runway {
          height: 19px;
          border-radius: 10px;
          .el-slider__bar {
            height: 19px;
            background-color: rgba(0, 0, 0, 0.3);
          }
          .el-slider__button-wrapper {
            top: -8px;
            display: flex;
            align-items: center;
            justify-content: center;
            .el-slider__button {
              width: 23px;
              height: 23px;
              border: 2px solid rgba(0, 0, 0, 0.5);
            }
          }
        }
      }
      span {
        font-size: 23px;
        opacity: 0.8;
      }
    }
  }
}

.jessibuca-btn {
  width: 20px;
  color: rgb(255, 255, 255);
  line-height: 27px;
  margin: 0px 10px;
  padding: 0px 2px;
  cursor: pointer;
  text-align: center;
  font-size: 0.8rem !important;
}

.buttons-box-right {
  display: flex;
  align-items: center;
  i {
    cursor: pointer;
    margin-right: 20px;
    line-height: 58px;
    font-size: 42px;
  }
}
</style>
