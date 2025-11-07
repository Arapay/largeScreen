<template>
  <ModuleBox title="监控自选" width="100%" height="600px">
    <Space :size="[0, 0]" :wrap="true">
      <div v-for="(item, index) in rtcList" :key="item.id" class="hx-space-item">
        <div class="video-title">
          <img src="@/assets/images/monitoring_icon.png" alt="" class="video-icon" />
          {{ item.config.name || '机房监控' }}
        </div>
        <!--  @drop="getVideoByDrop($event,idx)" @dragover="DropOver" -->
        <div class="video-wapper" @drop="getVideoByDrop($event, index)" @dragover="handleDropOver">
          <div :class="item.videoUrl ? 'mask' : ''">
            <wsPlayer v-if="item.videoUrl" :has-control="false" :video-url="item.videoUrl" />
            <i class="iconfont icon-guanbi1" @click="clearCamera(item, index)" />
          </div>
        </div>
      </div>
    </Space>
  </ModuleBox>
</template>

<script setup>
import wsPlayer from '@/components/services/video/wsPlayer'; // ws摄像头
import ModuleBox from '@/components/libs/ModuleBox.vue';
import Space from '@/components/services/Space.vue';
// import EventBus from '@/utils/EventBus'
import { inject, onBeforeUnmount, onMounted, reactive, nextTick } from 'vue';
const EventBus = inject('$bus');
const monitorProps = defineProps({
  name: {
    type: String,
    default: '',
  },
});
const { VITE_APP_VIDEO_PATH } = import.meta.env;

let rtcList = reactive([
  {
    id: 1,
    connectType: '',
    token: '',
    name: '',
    control: false,
    videoId: 'hvideo2',
    config: { label: '', token: '', name: '' },
  },
  {
    id: 2,
    connectType: '',
    token: '',
    name: '',
    control: false,
    videoId: 'hvideo3',
    config: { label: '', token: '', name: '' },
  },
  {
    id: 3,
    connectType: '',
    token: '',
    name: '',
    control: false,
    videoId: 'hvideo4',
    config: { label: '', token: '', name: '' },
  },
  {
    id: 4,
    connectType: '',
    token: '',
    name: '',
    control: false,
    videoId: 'hvideo5',
    config: { label: '', token: '', name: '' },
  },
]);

function queryNvrPlayer(deviceId, channelId) {
  const url = `/api/play/start/${deviceId}/${channelId}`;
  fetch(VITE_APP_VIDEO_PATH + url, {
    headers: {
      Authorization: '44dc9d0a-85a9-41cc-9e14-193c4ba1c480',
    },
  })
    .then((res) => res.json())
    .then((res) => {
      console.log('请求播放', res);
    });
}
function clearCamera(item, index) {
  rtcList[index].config.name = '';
  rtcList[index].videoUrl = '';
  updateCustomVideoArea(index);
  // console.log('------', item, index)
}
function getVideoByDrop(e, id) {
  const data = JSON.parse(e.dataTransfer.getData('configData'));
  console.log(data, '拖入自选区放下');
  rtcList[id].config.name = data.name;
  rtcList[id].videoUrl = data.ws_flv;
  updateCustomVideoArea(id);
}
function handleDropOver(e) {
  e.preventDefault();
}
function updateCustomVideoArea(id) {
  const json = rtcList[id];
  rtcList.splice(id, 1);
  nextTick(() => {
    rtcList.splice(id, 0, json);
    localStorage.setItem('security-video-config', JSON.stringify(rtcList));
  });
}
onMounted(() => {
  if (localStorage['security-video-config']) {
    rtcList = reactive(JSON.parse(localStorage.getItem(monitorProps.name)));
    rtcList.forEach((r) => {
      queryNvrPlayer(r.deviceId, r.channelId);
    });
  }
  EventBus.on('CHANGE_TOKEN', (data) => {
    console.log('TOKEN 发生改变');
    if (localStorage['security-video-config']) {
      rtcList.forEach((r) => {
        r.videoUrl = r.videoUrl ? `${r.videoUrl.split('=')[0]}=${data}` : '';
        queryNvrPlayer(r.deviceId, r.channelId);
      });
      nextTick(() => {
        localStorage.setItem('security-video-config', JSON.stringify(rtcList));
        setTimeout(() => {
          rtcList = reactive(rtcList);
        }, 1000);
      });
    }
  });
  EventBus.on('configData', (data) => {
    let k = 0;
    const fillVideo = rtcList.find((o, index) => {
      k = index;
      return !o.config.label;
    });
    console.log('----', data);
    rtcList[k].config.name = data.name;
    rtcList[k].videoUrl = data.ws_flv;
    updateCustomVideoArea(k);
  });
});
onBeforeUnmount(() => {
  EventBus.off('configData');
});

// export default {
//   components: { ModuleBox, Space, wsPlayer },
//   props: monitorProps,
//   data() {
//     return {
//       rtcList: [
//         { id: 1, connectType: '', token: '', name: '', control: false, videoId: 'hvideo2', config: { label: '', token: '', name: '' }},
//         { id: 2, connectType: '', token: '', name: '', control: false, videoId: 'hvideo3', config: { label: '', token: '', name: '' }},
//         { id: 3, connectType: '', token: '', name: '', control: false, videoId: 'hvideo4', config: { label: '', token: '', name: '' }},
//         { id: 4, connectType: '', token: '', name: '', control: false, videoId: 'hvideo5', config: { label: '', token: '', name: '' }}
//       ],
//       activeToken: '48b0--52'
//     }
//   },
//   mounted() {
//     if (localStorage['security-video-config']) {
//       this.rtcList = JSON.parse(localStorage.getItem(this.name))
//       this.rtcList.forEach(r => {
//         this.queryNvrPlayer(r.deviceId, r.channelId)
//       })
//     }
//     EventBus.$on('CHANGE_TOKEN', data => {
//       console.log('TOKEN 发生改变')
//       if (localStorage['security-video-config']) {
//         const { rtcList } = this
//         rtcList.forEach(r => {
//           r.videoUrl = r.videoUrl ? `${r.videoUrl.split('=')[0]}=${data}` : ""
//           this.queryNvrPlayer(r.deviceId, r.channelId)
//         })
//         this.$nextTick(() => {
//           localStorage.setItem('security-video-config', JSON.stringify(rtcList))
//           setTimeout(() => {
//             this.rtcList = rtcList
//           }, 1000)
//         })
//       }
//     })
//     EventBus.$on('configData', data => {
//       let k = 0
//       const fillVideo = this.rtcList.find((o, index) => {
//         k = index
//         return !o.config.label
//       })
//       // this.rtcList[k].connectType = data.connectType
//       // if (data.connectType === 'lingshi') {
//       //   this.rtcList[k].token = data.token
//       //   this.rtcList[k].name = data.name
//       //   // this.rtcList[k].config.token = data.token
//       //   this.rtcList[k].host = data.host
//       //   this.rtcList[k].config.name = data.name
//       // }
//       // if (data.connectType === 'rtc') {
//       //   this.rtcList[k].name = data.name
//       //   this.rtcList[k].config.name = data.name
//       // }
//       // if (data.connectType === 'ws') {

//       // }
//       console.log('----', data)
//       this.rtcList[k].config.name = data.name
//       this.rtcList[k].videoUrl = data.ws_flv
//       this.updateCustomVideoArea(k)
//     })
//   },
//   beforeDestroy() {
//     EventBus.$off('configData')
//   },
//   methods: {
//     queryNvrPlayer(deviceId, channelId) {
//       const url = `/api/play/start/${deviceId}/${channelId}`
//       fetch(VITE_APP_VIDEO_PATH + url, {
//         headers: {
//           Authorization: '44dc9d0a-85a9-41cc-9e14-193c4ba1c480'
//         }
//       })
//         .then(res => res.json())
//         .then(res => {
//           console.log('请求播放', res)
//         })
//     },
//     clearCamera(item, index) {
//       this.rtcList[index].config.name = ''
//       this.rtcList[index].videoUrl = ''
//       this.updateCustomVideoArea(index)
//       // console.log('------', item, index)
//     },
//     getVideoByDrop(e, id) {
//       const data = JSON.parse(e.dataTransfer.getData('configData'))
//       console.log(data, '拖入自选区放下')
//       // this.rtcList[id].connectType = data.connectType
//       // if (data.connectType === 'lingshi') {
//       //   this.rtcList[id].token = data.token
//       //   this.rtcList[id].name = data.name
//       //   this.rtcList[id].host = data.host
//       //   this.rtcList[id].config.token = data.token
//       //   this.rtcList[id].config.name = data.name
//       // } else if (data.connectType === 'rtc') {
//       //   this.rtcList[id].name = data.name
//       //   this.rtcList[id].config.name = data.name
//       // } else if (data.connectType === 'ws') {
//       //   this.rtcList[id].videoUrl = data.ws_flv
//       //   this.rtcList[id].deviceId = data.deviceId
//       //   this.rtcList[id].channelId = data.channelId
//       // }
//       this.rtcList[id].config.name = data.name
//       this.rtcList[id].videoUrl = data.ws_flv
//       // this.rtcList[id].config.label = (Vue.prototype.GLOBAL_CONFIG.security.jkMapping.filter(i => i.token == data.token)[0] && Vue.prototype.GLOBAL_CONFIG.security.jkMapping.filter(i => i.token == data.token)[0].name) || '示例摄像头'
//       this.updateCustomVideoArea(id)
//     },
//     handleDropOver(e) {
//       e.preventDefault()
//     },
//     updateCustomVideoArea(id) {
//       const json = this.rtcList[id]
//       this.rtcList.splice(id, 1)
//       this.$nextTick(() => {
//         this.rtcList.splice(id, 0, json)
//         localStorage.setItem('security-video-config', JSON.stringify(this.rtcList))
//       })
//     }
//   }
// }
</script>

<style lang="scss" scoped>
.hx-space-item {
  width: 48%;
  pointer-events: initial;
  cursor: pointer;
  overflow: hidden;
}
.video-title {
  font-size: $size28;
  margin-bottom: 10px;
}
.video-icon {
  width: 24px;
  height: 28px;
}
.video-wapper {
  height: 202px;
  @include border($color: $font-color-number-primary);
  .iconfont {
    display: none;
    zoom: 2;
    position: absolute;
    right: 3px;
    top: 3px;
    cursor: pointer;
  }
  .mask {
    height: 100%;
    width: 100%;
    position: relative;
    &:hover {
      .iconfont {
        display: block;
      }
      ::after {
        content: '';
        width: 100%;
        height: 100%;
        background-color: rgba($color: #000000, $alpha: 0.6);
        position: absolute;
      }
    }
  }
}
</style>
