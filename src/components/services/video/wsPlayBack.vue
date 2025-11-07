<script>
import wsPlayer from './wsPlayer.vue';
import EventBus from '@/utils/EventBus';
const { VITE_APP_VIDEO_PATH } = import.meta.env;

export default {
  components: {
    wsPlayer,
  },
  props: {
    name: {
      type: String,
      default: '这是一个摄像头',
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
  data() {
    return {
      playbackDate: '', // 回放日期
      playbackList: [], // 视频回放的列表
      currentPlayback: {}, // 当前选中的回放
      videoUrl: '', // 视频回放地址
      timeRange: '', // 回放时间段
      isSeleted: false, // 是否选中
      timer: null, // 定时器
      streamId: '', // 流id
      loading: false, // 视频加载中
      searchLoading: false, // 搜索加载中
    };
  },
  methods: {
    fmtTimeRange(data) {
      return data.startTime.slice(-8) + ' ~ ' + data.endTime.slice(-8);
    },
    queryRecords() {
      if (!this.playbackDate) {
        this.handleClear();
        this.loading = false;
        this.searchLoading = false;
        return;
      }
      this.searchLoading = true;
      this.playbackList = [];
      const startTime = this.playbackDate + ' 00:00:00';
      const endTime = this.playbackDate + ' 23:59:59';
      const url =
        '/api/gb_record/query/' +
        this.deviceId +
        '/' +
        this.channelId +
        '?startTime=' +
        startTime +
        '&endTime=' +
        endTime;
      fetch(VITE_APP_VIDEO_PATH + url, {
        headers: {
          Authorization: '44dc9d0a-85a9-41cc-9e14-193c4ba1c480',
        },
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res);
          this.playbackList = res.data.recordList;
          this.searchLoading = false;
        });
    },
    playRecord(data) {
      this.isSeleted = true;
      this.loading = true;
      this.currentPlayback = data;
      this.videoUrl = '';
      const url =
        '/api/playback/start/' +
        this.deviceId +
        '/' +
        this.channelId +
        '?startTime=' +
        data.startTime +
        '&endTime=' +
        data.endTime;
      fetch(VITE_APP_VIDEO_PATH + url, {
        headers: {
          Authorization: '44dc9d0a-85a9-41cc-9e14-193c4ba1c480',
        },
      })
        .then((res) => res.json())
        .then((res) => {
          console.log(res);
          this.videoUrl = res.ws_flv.replace('192.168.0.70:8080', '124.112.64.97:3000/camera_server_url');
          this.streamId = res.stream;
          this.loading = false;
        });
    },
    handleClear() {
      this.isSeleted = false;
      this.currentPlayback = {};
      this.playbackList = [];
      this.videoUrl = '';
    },
    closePlayBack() {
      console.log('wsBackToLive');
      EventBus.$emit('wsBackToLive');
    },
  },
};
</script>

<template>
  <div class="ws-playback-containr">
    <div class="playback-left">
      <div class="date-picker">
        <el-date-picker
          v-model="playbackDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="选择日期"
          @change="queryRecords(playbackDate)"
        />
        <i class="el-icon-date" />
      </div>
      <div v-loading="searchLoading" class="time-range">
        <el-scrollbar style="height: 100%">
          <div
            v-for="(item, i) in playbackList"
            :key="i"
            class="time-range_item"
            :class="{
              isActive: item.startTime === currentPlayback.startTime && item.endTime === currentPlayback.endTime,
            }"
          >
            <span>{{ fmtTimeRange(item) }}</span>
            <img src="./img/play.png" alt="" @click="playRecord(item)" />
          </div>
        </el-scrollbar>
      </div>
    </div>
    <div class="playback-right">
      <div class="name">
        <span>{{ name }}</span>
        <i class="el-icon-close" @click="closePlayBack()" />
      </div>
      <div v-loading="loading" class="video">
        <div v-if="!isSeleted" class="mask">
          <img src="./img/play2.png" alt="" />
          <div>请选择播放时间</div>
        </div>
        <div v-if="videoUrl" class="ws-player">
          <wsPlayer
            ref="backPlayer"
            :video-url="videoUrl"
            :start-time="currentPlayback.startTime"
            :end-time="currentPlayback.endTime"
            is-playback
            :stream-id="streamId"
            :device-id="deviceId"
            :channel-id="channelId"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ws-playback-containr {
  width: 100%;
  height: 1284px;
  background: #061623;
  border: 2px solid #3a72e5;
  display: flex;
  .playback-left {
    flex-basis: 496px;
    overflow: hidden;
    .date-picker {
      position: relative;
      display: flex;
      :deep(.el-date-editor) {
        flex: 1;
        margin: 10px 14px;
        background: #122b51;
        .el-icon-date {
          display: none;
        }
        input {
          background: #122b51;
          color: #fff;
          font-size: 28px;
          border-radius: 0px !important;
          height: 72px !important;
        }
        .el-input__suffix {
          right: 55px;
          .el-icon-circle-close {
            transform: scale(2);
          }
        }
      }
      .el-icon-date {
        position: absolute;
        right: 30px;
        top: 30px;
      }
    }
    .time-range {
      height: 1206px;
      padding: 0 13px;
      .time-range_item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 72px;
        line-height: 72px;
        border-bottom: 1px solid #1f4078;
        padding: 13px 10px;
        span {
          font-size: 30px;
          opacity: 0.65;
        }
        img {
          width: 32px;
          height: 32px;
          cursor: pointer;
        }
        &.isActive {
          background: linear-gradient(0deg, #27447d 0%, #0c1432 100%);
        }
      }
    }
  }
  .playback-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    .name {
      height: 72px;
      background: #193867;
      margin: 10px 14px 10px 0;
      border: 2px solid #3a72e5;
      line-height: 52px;
      font-size: 32px;
      display: flex;
      justify-content: space-between;
      padding: 10px 15px;
      .el-icon-close {
        line-height: 52px;
        font-weight: 900;
        cursor: pointer;
      }
    }
    .video {
      flex: 1;
      margin: 0 14px 10px 0;
      position: relative;
      border: 2px solid #3a72e5;
      .mask {
        width: 100%;
        height: 100%;
        position: absolute;
        z-index: 11;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        background: #0d1c37;
        img {
          width: 168px;
          height: 170px;
        }
        div {
          margin-top: 42px;
          font-size: 30px;
          opacity: 0.45;
        }
      }
      .ws-player {
        width: 100%;
        height: 100%;
      }
    }
  }
}
</style>
