<template>
  <div>
    <img v-if="moveMode" id="cursor" ref="cursor" class="cursor" />
    <div ref="controlMsg" class="control-msg" :style="{ color: moveMode ? 'green' : 'red' }">
      {{ controlMsg }}
    </div>
    <div style="position: fixed; right: 0; bottom: 0px">
      <video id="webcam" ref="webcam" autoplay playsinline class="video" />
      <canvas
        id="output_canvas"
        ref="output_canvas"
        class="output_canvas"
        width="480"
        height="360"
        style="position: absolute; left: 0px; top: 0px"
      />
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { GestureRecognizer, FilesetResolver } from '@mediapipe/tasks-vision';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import { HAND_CONNECTIONS } from '@mediapipe/hands';
import SceneControl from '@/utils/SceneControl';

const lastVideoTime = ref(0);
const gestureRecognizer = ref(null);
const webcamRunning = ref(true);
const webcam = ref(null);
const output_canvas = ref(null);
const videoWidth = ref('240px');
const videoHeight = ref('180px');
const frame_num = ref(0);
const cursor = ref(null);

const currentGesture = ref({
  categoryName: '',
  x: 0,
  y: 0,
  z: 0,
  hand: 'Right',
});
const lastGesture = ref({
  categoryName: '',
  x: 0,
  y: 0,
  z: 0,
  hand: 'Right',
});
// 是否移动模式
const moveMode = ref(false);
const controlMsg = ref('移动模式已关闭');

async function init() {
  await initGestureRec();
  navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    webcam.value.srcObject = stream;
    webcam.value.addEventListener('loadeddata', predictWebcam);
  });
}

const initGestureRec = async () => {
  // Create task for image file processing:
  const vision = await FilesetResolver.forVisionTasks(
    // path/to/wasm/root
    '/@mediapipe/tasks-vision/wasm',
  );

  gestureRecognizer.value = await GestureRecognizer.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: '/models/gesture_recognizer.task',
      delegate: 'GPU',
    },
    runningMode: 'VIDEO',
    numHands: 1,
    selfieMode: true,
  });
};

// 识别视频中的手势
const predictWebcam = async () => {
  if (webcamRunning.value === true) {
    window.requestAnimationFrame(predictWebcam);
  }
  const video = webcam.value;
  const canvasElement = output_canvas.value;
  const canvasCtx = canvasElement.getContext('2d');

  canvasElement.style.height = videoHeight.value;
  video.style.height = videoHeight.value;
  canvasElement.style.width = videoWidth.value;
  video.style.width = videoWidth.value;

  let results = '';
  // Now let's start detecting the stream.
  const nowInMs = performance.now();
  if (video.currentTime !== lastVideoTime.value) {
    lastVideoTime.value = video.currentTime;
    results = gestureRecognizer.value.recognizeForVideo(video, nowInMs);
  }
  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

  // 绘制手部图像
  if (results.landmarks) {
    for (const landmarks of results.landmarks) {
      drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
        color: '#00FF00',
        lineWidth: 5,
      });
      drawLandmarks(canvasCtx, landmarks, { color: '#FF0000', lineWidth: 2 });
    }
  }
  canvasCtx.restore();
  if (!results.gestures) return;
  if (results.gestures.length > 0) {
    // 手势名字
    const { categoryName } = results.gestures[0][0];
    // 置信度
    const categoryScore = parseFloat(results.gestures[0][0].score * 100).toFixed(2);

    const handLandmarks = results.landmarks;
    const topGesture = results.gestures[0][0];
    const handInfo = results.handednesses[0][0];

    // 实时移动光标
    moveCursor(topGesture, handLandmarks, handInfo);

    // 隔几帧检测
    if (frame_num.value % 5 == 0) {
      // 设置上次的手势信息
      if (topGesture) {
        currentGesture.value['categoryName'] = topGesture.categoryName;
        currentGesture.value['hand'] = handInfo.categoryName;
      }
      if (handLandmarks && handLandmarks.length > 0) {
        // 手势位置取中指最下方关节位置
        currentGesture.value['x'] = handLandmarks[0][9].x;
        currentGesture.value['y'] = handLandmarks[0][9].y;
        currentGesture.value['z'] = handLandmarks[0][9].z;
      }
      deal_with_gesture();
    }
  } else {
    lastGesture.value = null;
  }
  frame_num.value++;
};

// 处理手势
function deal_with_gesture() {
  let delta_x = 0;
  let delta_y = 0;
  let delta_z = 0;
  // 检测到的手和上次是同一个手
  if (!lastGesture.value) {
    lastGesture.value = JSON.parse(JSON.stringify(currentGesture.value));
  }
  // console.log(currentGesture.value)
  if (currentGesture.value['hand'] == lastGesture.value['hand']) {
    delta_x = currentGesture.value['x'] - lastGesture.value['x'];
    delta_y = currentGesture.value['y'] - lastGesture.value['y'];
    delta_z = currentGesture.value['z'] - lastGesture.value['z'];
    delta_x = Math.abs(delta_x) >= 0.1 ? delta_x : 0;
    delta_y = Math.abs(delta_y) >= 0.1 ? delta_y : 0;
    delta_z = Math.abs(delta_z) >= 0.005 ? delta_z : 0;
    // 当前是手掌的手势，且是右手（js识别左右手是反的）
    if (currentGesture.value['categoryName'] == 'Closed_Fist' && currentGesture.value['hand'] == 'Left') {
      // console.log('缩放', delta_z)
      const value = Math.abs(delta_z) * 10;
      const name = 'ZoomOut';
      if (value !== 0) {
        const data = {
          name,
          value: value,
        };
        SceneControl.pushControl(data);
      }
    }
    if (currentGesture.value['categoryName'] == 'Closed_Fist' && currentGesture.value['hand'] == 'Right') {
      // console.log('缩放', delta_z)
      const value = Math.abs(delta_z) * 10;
      const name = 'ZoomIn';
      if (value !== 0) {
        const data = {
          name,
          value: value,
        };
        SceneControl.pushControl(data);
      }
    }
    // 当前是手掌的手势，且是右手（js识别左右手是反的）
    if (currentGesture.value['categoryName'] == 'Open_Palm' && currentGesture.value['hand'] == 'Left') {
      // console.log('旋转', delta_x, delta_y)
      const x = Math.abs(delta_x);
      const y = Math.abs(delta_y);
      let value = 0;
      value = x > y ? delta_x : delta_y;

      if (value !== 0) {
        const data = {
          name: 'TurnRate',
          value: value * -1,
        };
        SceneControl.pushControl(data);
      }
    }

    // 当前是手掌的手势，且是左手（js识别左右手是反的）
    if (currentGesture.value['categoryName'] == 'Open_Palm' && currentGesture.value['hand'] == 'Right') {
      // console.log('平移', delta_x, delta_y, delta_z)
      const x = Math.abs(delta_x);
      const y = Math.abs(delta_y);
      let value = 0;
      value = x > y ? delta_x : delta_y;

      if (value !== 0) {
        const name = x > y ? 'MoveRight' : 'MoveForward';
        // console.log(name, delta_x, delta_y, delta_z)
        const data = {
          name,
          value,
        };
        SceneControl.pushControl(data);
      }
    }

    // 当前是大拇指朝上，且是左手（js识别左右手是反的），打开移动模式，可通过食指移动指针
    if (currentGesture.value['categoryName'] == 'Thumb_Up' && currentGesture.value['hand'] == 'Right') {
      controlMsg.value = '移动模式已开启';
      // moveMode.value = true
    }
    // 当前是大拇指朝下，且是左手（js识别左右手是反的），打开移动模式，可通过食指移动指针
    if (currentGesture.value['categoryName'] == 'Thumb_Down' && currentGesture.value['hand'] == 'Right') {
      controlMsg.value = '移动模式已关闭';
      moveMode.value = false;
    }
    lastGesture.value = JSON.parse(JSON.stringify(currentGesture.value));
  } else {
    lastGesture.value = null;
  }
}

// 移动光标
function moveCursor(topGesture, handLandmarks, handInfo) {
  // 如果移动模式开启了, 且是右手操作
  if (moveMode.value && handInfo.categoryName == 'Left') {
    cursor.value.style.right = handLandmarks[0][8].x * document.documentElement.clientWidth + 'px';
    cursor.value.style.top = handLandmarks[0][8].y * document.documentElement.clientHeight + 'px';
    // 距离
    const distance = (cursor.value.style.top = handLandmarks[0][8].z);
    if (distance < -0.25) {
      console.log('点击', handLandmarks[0][8].x, handLandmarks[0][8].y);
    }
  }
}
defineExpose({
  init,
});
</script>
<style lang="scss" scoped>
.output_canvas {
  transform: rotateY(180deg);
  -webkit-transform: rotateY(180deg);
  -moz-transform: rotateY(180deg);
}

.video {
  clear: both;
  display: block;
  transform: rotateY(180deg);
  -webkit-transform: rotateY(180deg);
  -moz-transform: rotateY(180deg);
}

.cursor {
  background: #fff;
  height: 2rem;
  width: 2rem;
  border-radius: 1rem;
  position: fixed;
  z-index: 99;
  padding: 0;
  opacity: 0.8;
}

.control-msg {
  position: relative;
  top: -50px;
}
</style>
