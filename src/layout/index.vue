<script setup>
import ScaleBox from '@/components/ScaleBox.vue';
import FloorSelect from '@/components/FloorSelect.vue';
import Voice from './components/voice/Voice.vue';
import LayoutHeader from './layoutHeader';
import LayoutHeaderLandscape from './layoutHeaderLandscape';
import LayoutNav from './layoutNav';
import { api_load, connectSignalServer, api_send } from '@/utils/uePlayer/litAPI';
import { useRouter } from 'vue-router';
import Control from '@/components/Control.vue';
import Gesture from './components/gesture/index.vue';

import WSClientSync from '@/utils/wsClientSync';
import { computed, onMounted, ref } from 'vue';

import EventBus from '@/utils/EventBus';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();

const gesture = ref(null);

function sync() {
  WSClientSync.getInstance().initWS('ws://192.168.100.85:9990/websocket');
  // WSClientSync.getInstance().initWS('ws://49.7.210.27:9980/websocket')
}

EventBus.on('alert', () => {
  setTimeout(() => {
    const data = {
      build: '皖能大厦', // 建筑物id (项目中约定)
      floorNum: '27', // 要拆解的楼层(1楼为1,地下一楼为-1)
    };
    api_send('SplitBuild', data, () => {
      console.log(123);
    });
  }, 1000);
});

const router = useRouter();
onMounted(() => {
  const { VITE_APP_UE_SERVER_IP } = import.meta.env;
  // 初始化websocket
  // sync()
  // api_load('http://192.168.26.171:90/signallingserver', () => {})
  // initAndStart()

  connectSignalServer(`${VITE_APP_UE_SERVER_IP}:801`, () => {});

  /**
   * 二选一 之一-通过matchmaker分配signalserver
   * */

  // 1.@@@@@ 通过配置ue服务的地址配置代理后的地址来进行ws转wss
  // 用自己的nginx将matchmaker地址代理到 https
  // 需要修改 WebServers\SignallingWebServer 下的 cirrus.js
  // 457行 改为 address: 'ws_server_wss',
  // api_load('/matchmaker/signallingserver', () => {})

  // 2.@@@@@ 不代理matchmaker，直接通过http协议连接（不部署https服务的时候直接用即可）
  // api_load('http://192.168.100.59:90/signallingserver', () => { })

  /**
   * 二选一 之二-绕过matchmaker连接signalserver
   * */

  // 1.@@@@@ 通过代理将signalserver从ws转成wss
  // 配合listAPI.js 1276行来修改
  // connectSignalServer('/ws_server_wss', () => {})

  // 2.@@@@@ 通过ws协议直接连接signalserver（不部署https服务的时候直接用即可）
  // connectSignalServer('49.7.210.27:801', () => {})

  // 手势控制
  // gesture.value.init()
});

const visualMainStyle = computed(() => {
  return {
    'padding-top': isLandscape.value ? '234px' : ' 2472px',
    'background-image': isLandscape.value
      ? 'none'
      : `url(${new URL('@/assets/project/background.png', import.meta.url)})`,
    'background-size': '140% 115%',
    'background-repeat': 'no-repeat',
    'background-position': 'center -100px',
  };
});
</script>

<template>
  <div class="visual-warpper">
    <div class="video-player">
      <div id="player">
        <div id="videoPlayOverlay" />
      </div>
    </div>
    <ScaleBox :no-shade="!isLandscape" full-width full-height>
      <KeepAlive>
        <component :is="isLandscape ? LayoutHeaderLandscape : LayoutHeader"></component>
      </KeepAlive>
      <div class="visual-main" :style="visualMainStyle">
        <LayoutNav v-show="!isLandscape" />
        <RouterView v-slot="{ Component }">
          <Transition name="slide-right" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </div>
      <!-- <BottomNav ref="bottomNav" /> -->
      <FloorSelect type="metting" />
    </ScaleBox>

    <!-- <Gesture ref="gesture" /> -->

    <!-- <Control /> -->
    <Voice />
  </div>
</template>

<style lang="scss" scoped>
.visual-warpper {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
  user-select: none;

  .video-player {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: v-bind('isLandscape ? "100%" : "76.1%"'); // 横屏适配
    background-color: #000000;

    #player {
      width: 100%;
      height: 100%;
    }

    #videoPlayOverlay {
      width: 100%;
      height: 100%;
      position: absolute;
      left: 0;
      top: 0;
    }
  }

  .ht-cont {
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    pointer-events: initial;
  }

  .visual-main {
    position: fixed;
    padding-top: 2472px;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 1;
    object-fit: fill;
    // background-image: url('@/assets/project/background.png');
    // background-size: 140% 140%;
    // background-repeat: no-repeat;
    // background-position: center -262px;
  }
}
</style>
