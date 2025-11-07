import mitt from 'mitt';

function createWsDirective(wsClientSync) {
  return {
    created(el, binding, vnode) {
      const { instance, value } = binding;
      const onClick = vnode.props.onClick;
      const onFocus = vnode.props.onFocus;
      el.dataset.wsId = '' + value;
      const event = {
        type: '',
        id: el.dataset.wsId,
        data: {
          content: '',
        },
      };
      // console.log(el, binding, vnode)

      const handler = {
        click: () => {
          onClick && onClick();
        },
        focus: () => {
          el.focus();
          onFocus && onFocus();
        },
        input: (data) => {
          el.value = data.content;
        },
      };

      wsClientSync.emitter?.on('WS_EVENT', (event) => {
        const { type, id, data } = JSON.parse(event);
        console.log(event);
        if (id === el.dataset.wsId) {
          handler[type](data);
        }
      });

      if (onClick) {
        el.onclick = function () {
          event.type = 'click';
          wsClientSync.ws?.send(JSON.stringify(event));
        };
      }
      if (vnode.type === 'textarea' || vnode.type === 'input') {
        el.onfocus = function () {
          event.type = 'focus';
          wsClientSync.ws?.send(JSON.stringify(event));
        };
        el.oninput = function () {
          event.type = 'input';
          event.data.content = el.value;
          wsClientSync.ws?.send(JSON.stringify(event));
        };
      }
    },
    updated(el, binding, vnode) {},
  };
}

class WSClientSync {
  ws = null;
  emitter = null;
  static instance = null;

  constructor() {
    this.emitter = mitt();
    WSClientSync.instance = this;
  }

  static getInstance() {
    if (!WSClientSync.instance) {
      WSClientSync.instance = new WSClientSync();
    }
    return WSClientSync.instance;
  }

  install(app) {
    const webSocket = this.ws;
    const emitter = this.emitter;
    app.directive('ws', createWsDirective(this));
  }

  initWS(ws_url) {
    const webSocket = new WebSocket(ws_url);
    this.ws = webSocket;

    if (typeof WebSocket == 'undefined') {
      console.log('您的浏览器不支持WebSocket');
      return;
    }

    // 打开事件
    webSocket.onopen = () => {
      console.log('Socket 已打开');
      // socket.send("这是来自客户端的消息" + location.href + new Date());
    };

    // 获得消息事件
    webSocket.onmessage = (msg) => {
      // 发现消息进入    开始处理前端触发逻辑
      this.emitter.emit('WS_EVENT', msg.data);
    };

    // 关闭事件
    webSocket.onclose = () => {
      console.log('Socket已关闭');
    };

    // 发生了错误事件
    webSocket.onerror = () => {
      alert('Socket发生了错误');
      // 此时可以尝试刷新页面
    };
  }
}

export default WSClientSync;
