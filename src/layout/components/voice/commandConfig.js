import router from '@/router';
import EventBus from '@/utils/EventBus';
export const HandleMaps = {
  首页: {
    handle: () => {
      router.push('/dashboard/index');
    },
  },
  概况: {
    handle: () => {
      router.push('/dashboard/index');
    },
  },
  人员: {
    handle: () => {
      router.push('/personnel/index');
    },
  },
  车辆: {
    handle: () => {
      router.push('/car/index');
    },
  },
  设备: {
    handle: () => {
      router.push('/device/index');
    },
  },
  安防: {
    handle: () => {
      router.push('/security/index');
    },
  },
  能耗: {
    handle: () => {
      router.push('/energy/index');
    },
  },
  消防: {
    handle: () => {
      router.push('/fire/index');
    },
  },
  事件: {
    handle: () => {
      router.push('/affair/index');
    },
  },
  消防报警模拟: {
    handle: () => {
      EventBus.emit('alert');
      router.push('/affair/index');
    },
  },
};

export const KeywordsMaps = {
  '/visual/general': ['机房', '重置视角'],
  '/visual/security/index': ['视频监控', '门禁', '大厅监控', '值班室', '机房监控', '走廊', '重置视角', '关闭'],
  '/visual/security/video': ['综合态势', '门禁', '大厅监控', '值班室', '机房监控', '走廊', '重置视角', '关闭'],
  '/visual/security/gate': [
    '综合态势',
    '视频监控',
    '指挥大厅',
    '决策',
    '设备机房',
    '新闻发布',
    '值班控制',
    '重置视角',
    '关闭',
  ],
  '/visual/machine_room': [
    '温度与湿度',
    '漏水',
    '向',
    '功率',
    '重',
    '空间',
    '返回',
    ['打开', '关闭', '回路一'],
    ['打开', '关闭', '回路2'],
    ['打开', '关闭', '回路3'],
    ['打开', '关闭', '回路4'],
    ['打开', '关闭', '回路5'],
    ['打开', '关闭', '回路6'],
  ],
};

export const globalKeywords = ['首页', '概况', '车辆', '设备', '安防', '能耗', '消防', '事件', '消防报警模拟'];
