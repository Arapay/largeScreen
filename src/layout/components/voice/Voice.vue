<template>
  <div v-show="visible" id="voice" class="voice-icon" @pointerdown="onMousedown" @pointerup="onMouseup">
    <svg id="check" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="#67c23a"
        d="M406.656 706.944 195.84 496.256a32 32 0 1 0-45.248 45.248l256 256 512-512a32 32 0 0 0-45.248-45.248L406.592 706.944z"
      />
    </svg>
    <svg id="close" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="#f56c6c"
        d="M764.288 214.592 512 466.88 259.712 214.592a31.936 31.936 0 0 0-45.12 45.12L466.752 512 214.528 764.224a31.936 31.936 0 1 0 45.12 45.184L512 557.184l252.288 252.288a31.936 31.936 0 0 0 45.12-45.12L557.12 512.064l252.288-252.352a31.936 31.936 0 1 0-45.12-45.184z"
      />
    </svg>
    <i id="microphone" class="microphone" />
    <div id="lines" class="lines">
      <span class="line l1" />
      <span class="line l2" />
      <span class="line l3" />
      <span class="line l4" />
      <span class="line l5" />
    </div>
  </div>
</template>
<script setup>
import Command from './Command';
import * as COMMAND_CONFIG from './commandConfig';
import { useRouter } from 'vue-router';
import { onMounted, ref } from 'vue';
import { uploadAudio, audioToText } from './request';
const router = useRouter();
const visible = ref(false);
const command = ref(null);

onMounted(() => {
  command.value = new Command(router, COMMAND_CONFIG);
  visible.value = true;
  console.log(router);
});

function onMousedown() {
  command.value?.startRecording();
}

async function onMouseup() {
  console.log(1);
  const audioBlob = await command.value?.stopRecording();
  try {
    const text = await recognition(audioBlob);
    console.log(text);
  } catch (error) {
    console.error(error);
  }
}

function recognition(audio) {
  return new Promise((resolve, reject) => {
    uploadAudio(audio)
      .then((res) => {
        if (res.data['path']) {
          audioToText(res.data['path'], 0)
            .then((textRes) => {
              resolve(textRes.data);
            })
            .catch((error) => {
              console.error('语音转文字失败', error);
              reject(error);
            });
        }
      })
      .catch((uploadError) => {
        reject(Error('上传语音出错！', uploadError));
      });
  });
}
</script>
<style lang="scss" scoped>
.voice-icon {
  pointer-events: initial;
  position: fixed;
  display: block;
  top: 70px;
  left: 50%;
  margin-left: -20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(145deg, #ffffff28, #dde0ee3b);
  cursor: pointer;
  &:hover {
    background: linear-gradient(145deg, #ffffff50, #dde0ee50);
    .microphone {
      opacity: 1;
    }
  }
  &.ing {
    .lines {
      display: block;
    }
    .microphone {
      display: none;
    }
  }
  &.matched {
    #check {
      display: block;
    }
  }
  svg {
    display: none;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 35px;
    height: 35px;
    z-index: 1;
  }
  .line {
    position: absolute;
    top: 50%;
    margin-top: -10px;
    margin-left: -2px;
    width: 3px;
    border-radius: 8px;
    background: linear-gradient(0deg, rgba(0, 212, 255, 1) 0%, rgba(12, 12, 158, 1) 50%, rgba(0, 212, 255, 1) 100%);
    box-shadow: 0 0 7px 2px rgba(0, 0, 0, 0.3);
    height: 20px;
    animation: note 0.2s ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
  .microphone {
    display: block;
    width: 100%;
    height: 100%;
    background-repeat: no-repeat;
    background-size: 25px;
    background-position: center;
    background-image: url('./micro.png');
    opacity: 0.8;
  }
  .lines {
    display: none;
  }
  .l1 {
    left: 20%;
    animation-delay: -1s;
  }
  .l2 {
    left: 35%;
    animation-delay: -0.66s;
  }
  .l3 {
    left: 50%;
    animation-delay: -0.33s;
  }
  .l4 {
    left: 65%;
    animation-delay: -0.66s;
  }
  .l5 {
    left: 80%;
    animation-delay: -1s;
  }
  @keyframes note {
    from {
      transform: scaleY(0.5);
    }
    to {
      transform: scaleY(1.5);
    }
  }
}
</style>
