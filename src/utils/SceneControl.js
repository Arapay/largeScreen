import { api_send } from '@/utils/uePlayer/litAPI';

class SceneControl {
  queue = [];
  running = false;
  constructor() {
    console.log('SceneControl is instantiation');
  }
  pushControl(data) {
    const { name, value } = data;
    const interval = new Interval(name, value, this);
    if (!this.running) {
      interval.start();
    }
  }
  clearQueue() {
    this.queue = [];
  }
  pushToQueue(interval) {
    this.queue.push(interval);
  }
  stop() {
    this.running = false;
    this.queue.forEach((item) => {
      item.stop();
    });
    this.clearQueue();
  }
}

class Interval {
  isFinish = false;
  name = '';
  value = 0;
  interval = null;
  timeout = null;
  index = 0;
  time = 0;
  constructor(name, value, control) {
    this.name = name;
    this.value = value > 0 ? 1 : -1;
    this.time = parseInt(Math.abs(value) * 2000);
    this.queue = control.queue;
    this.control = control;
    this.index = control.queue.length;
    control.pushToQueue(this);
  }
  start() {
    this.control.running = true;
    this.interval = setInterval(() => {
      api_send(this.name, { value: this.value });
    }, 10);
    this.setFinishHandle();
  }
  setFinishHandle() {
    this.timeout = setTimeout(() => {
      const next = this.queue[this.index + 1];
      this.isFinish = true;
      this.stop();
      if (next) {
        next.start();
      } else {
        // console.log('end')
        this.control.running = false;
        this.control.clearQueue();
      }
    }, this.time);
  }
  stop() {
    this.interval && clearInterval(this.interval);
    this.timeout && clearTimeout(this.timeout);
  }
}

export default new SceneControl();
