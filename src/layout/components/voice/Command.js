import { computed } from 'vue';

class Command {
  recording = false;
  audioChunks = [];
  mediaRecorder = null;
  audioBlob = null;
  constructor(vueRouter, config) {
    this.router = vueRouter;
    const { HandleMaps = {}, KeywordsMaps = {}, globalKeywords = [] } = config;
    this.HandleMaps = HandleMaps;
    this.KeywordsMaps = KeywordsMaps;
    this.globalKeywords = globalKeywords;

    this.init();
  }

  handler(keyword) {
    this.HandleMaps[keyword].handle();
  }

  init() {
    console.log(this.router.currentRoute.value.path);
    window.command = this;
    this.commandList = [];
    this.activeWords = this.globalKeywords.concat(this.KeywordsMaps[this.router.currentRoute.path] || []);
    this.router.afterEach((to, from) => {
      if (this.KeywordsMaps[to.path]) {
        this.activeWords = this.globalKeywords.concat(this.KeywordsMaps[to.path] || []);
      }
    });
  }

  startRecording() {
    this.recording = true;
    this.audioChunks = [];
    window.navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        this.mediaRecorder = new MediaRecorder(stream);
        this.mediaRecorder.start();

        this.mediaRecorder.addEventListener('dataavailable', (event) => {
          this.audioChunks.push(event.data);
        });
      })
      .catch((error) => {
        console.error('Error accessing microphone:', error);
      });
  }

  stopRecording() {
    return new Promise((resolve, reject) => {
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.stop();
        this.mediaRecorder.addEventListener('stop', () => {
          this.audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
          resolve(this.audioBlob);
        });
      } else {
        reject();
      }
    });
  }

  /**
   * @param {String} str 输入的指令
   */
  execute(str) {
    let matched = false;
    console.log('str', str);
    const matchedArr = [];
    for (let i = 0; i < this.activeWords.length; i++) {
      let keyword = this.activeWords[i];
      if (keyword instanceof Array) {
        const matchWords = [];
        keyword.forEach((item) => {
          if (str.indexOf(item) > -1) {
            matchWords.push(item);
          }
        });
        if (matchWords.length > 1) {
          keyword = matchWords.join('');
          matchedArr.push(keyword);
        }
      } else {
        if (str.indexOf(keyword) > -1) {
          matchedArr.push(keyword);
        }
      }
    }
    console.log(matchedArr);
    if (matchedArr.length) {
      // 按照指令长度排序，优先匹配较长的指令
      matchedArr.sort((a, b) => b.length - a.length);
      console.log(matchedArr);
      for (let i = 0; i < matchedArr.length; i++) {
        if (this.HandleMaps[matchedArr[i]]) {
          matched = true;
          this.handler(matchedArr[i]);
          break;
        }
      }
    }
    document.getElementById('lines').style.display = 'none';
    if (matched) {
      document.getElementById('check').style.display = 'block';
    } else {
      document.getElementById('close').style.display = 'block';
    }
    setTimeout(() => {
      document.getElementById('microphone').style.display = 'block';
      document.getElementById('close').style.display = 'none';
      document.getElementById('check').style.display = 'none';
    }, 1000);
  }
}

export default Command;
