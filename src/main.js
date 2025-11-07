import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';
import '@/styles/index.scss';
import '@/styles/iconfont/iconfont.css';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';

// EventBus 引入
import EventBus from 'mitt';

const $bus = new EventBus();

import PageContainer from '@/components/libs/PageContainer.vue';
// import './permission.js'

import WSClientSync from '@/utils/wsClientSync';
const WSCS = WSClientSync.getInstance();

const app = createApp(App);

// 注册全局组件
app.component('PageCont', PageContainer);

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app
  .use(router)
  // 注册前端同步指令
  .use(WSCS)
  .use(ElementPlus, {
    locale: zhCn,
  })
  .use(createPinia())
  .mount('#app');

app.provide('$bus', $bus);
app.config.globalProperties.$bus = $bus;
window.__APP__ = app;
