import dayjs from 'dayjs';

const mockAlertList = {
  critical: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'critical',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'critical',
    },
    {
      guid: 3,
      title: '入侵告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '2F内部控制室有授权人员进入',
      position: '2F',
      status: 'critical',
    },
    {
      guid: 4,
      title: '空气质量低',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '1F空气中PM2.5指数过高',
      position: '1F',
      status: 'critical',
    },
  ],
  important: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'important',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'important',
    },
  ],
  normal: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'normal',
    },
  ],
  notice: [
    {
      guid: 1,
      title: '火灾告警',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '4F设备机房内烟感探头告警',
      position: '4F',
      status: 'notice',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'notice',
    },
    {
      guid: 2,
      title: '用电功率过载',
      date: dayjs().format('YYYY-MM-DD') + ' 8:00:00',
      content: '主楼3F电表相电压过压3号学生公寓201用电功率过载',
      position: '3F',
      status: 'notice',
    },
  ],
};

export { mockAlertList };
