import { defineStore } from 'pinia';

export const useAppStore = defineStore('appSetting', {
  state: () => ({
    isLandscape: false,
    screenSize: {
      width: 832,
      height: 1440,
    },
    statedScreenSize: {
      // 按照设计图尺寸设置
      width: 2160,
      height: 3738,
    },
    scale: 1,
  }),
  getters: {
    getScreenSize(state) {
      return state.screenSize;
    },
    getScale(state) {
      return state.scale;
    },
    getIsLandscape(state) {
      return state.isLandscape;
    },
  },
  actions: {
    setScreenSize(size) {
      this.screenSize = size;
    },
    setScale(num) {
      this.scale = num;
    },
    setStatedScreenSize() {
      if (this.isLandscape) {
        this.statedScreenSize = {
          width: 3840,
          height: 2160,
        };
      } else {
        this.statedScreenSize = {
          width: 2160,
          height: 3738,
        };
      }
    },
    setIsLandscape(bool) {
      this.isLandscape = bool;
    },
  },
});
