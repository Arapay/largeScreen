import { getGateList, getGateRecord } from '@/api/icc';
import store from '@/store';
import dayjs from 'dayjs';
const openType = {
  42: '合法密码开门',
  43: '非法密码开门',
  44: '胁迫密码开门',
  45: '合法指纹开门',
  46: '非法指纹开门',
  48: '远程开门',
  49: '出门按钮',
  51: '合法刷卡',
  52: '非法刷卡',
  53: '门磁报警',
  54: '异常开门',
  55: '异常关门',
  56: '正常关门',
  57: '正常开门',
  61: '人像合法开门',
  62: '人像非法开门',
};

function createDeviceMap(datas) {
  const map = {};
  datas.forEach((item) => {
    const key = item.deviceName.split('-')[1] || item.deviceName;
    map[key] = item;
  });
  return map;
}

class IccDataGetter {
  static instance = null;
  gateMap = {};
  constructor() {
    IccDataGetter.instance = this;
    setInterval(() => {
      this.getGatesData();
    }, 15 * 1000);
  }

  static getInstance() {
    return IccDataGetter.instance || new IccDataGetter();
  }

  async getGatesData() {
    const res = await getGateList();
    this.gateMap = createDeviceMap(res.pageData);
    // console.log(this.gateMap)
    store.commit('icc/setGateMap', this.gateMap);
  }

  // 获取通行记录
  async getGateRecord(channelCode, page) {
    const data = {
      containDomain: '1',
      pageNum: page.current,
      pageSize: page.size,
      channelCode,
      startSwingTime: dayjs().format('YYYY-MM-DD') + ' 00:00:00',
      endSwingTime: dayjs().format('YYYY-MM-DD') + ' 23:59:59',
    };
    const res = await getGateRecord(data);
    // console.log(res)
    if (res) {
      return res.pageData;
    } else {
      return [];
    }
  }

  getData(name) {
    return this.gateMap[name] || {};
  }
}

export { openType };

export default IccDataGetter;
