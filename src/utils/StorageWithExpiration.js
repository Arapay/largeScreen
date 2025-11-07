import moment from 'dayjs';
/**
 * 存入localstorage的时候带上超时时间（以秒为单位)
 */
export default class StorageWithExpiration {
  constructor() {
    this.enableLog = true;
  }

  /**
   * @param {*} key 键
   * @param {*} value 值
   * @param {*} ttl 超时时间（以秒为单位)
   */
  set(key, value, ttl = 3600 * 4) {
    const expiration = moment().add(ttl, 's').utc(8); // 转北京时间,东8区
    const json = { data: value, expiration: expiration };
    const saveJsonStr = JSON.stringify(json);
    localStorage.setItem(key, saveJsonStr);
    if (this.enableLog) {
      console.log('设置值到localstorage: ' + saveJsonStr);
    }
  }

  /**
   * @param {*} key 键
   * @param {*} expireCb 回调（如果超时回调data为null，否则回调data为localstorage取出的值）
   */
  get(key, expireCb) {
    const saveJsonStr = localStorage.getItem(key);
    const localStorageData = JSON.parse(saveJsonStr);
    // 如果有过期时间字段，进行判断
    if (localStorageData && localStorageData.expiration) {
      // 过期了，用回调函数去请求处理
      if (moment().utc(8).diff(localStorageData.expiration) > 0) {
        expireCb && expireCb();
        if (this.enableLog) {
          console.log('值过期,从回调函数重新获取 ' + saveJsonStr);
        }
      } else {
        // 没过期，直接取出来用
        if (this.enableLog) {
          console.log('值未过期,直接获取使用:' + saveJsonStr);
        }
        expireCb && expireCb(localStorageData.data);
      }
      // 如果没有过期时间字段，直接用回调函数去请求处理
    } else {
      expireCb && expireCb();
      if (this.enableLog) {
        console.log('值过期,从回调函数重新获取 ' + saveJsonStr);
      }
    }
  }
}
