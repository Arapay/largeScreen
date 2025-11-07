import { requestGenerator } from '@/utils/request';
const { VITE_APP_ENERGY } = import.meta.env;
const service = requestGenerator('');

// 当年能耗数据查询
export function yearElecWaterData(data) {
  data.buildId = 'ef6d4b1316684673ae110f87fcb506ae';
  return service({
    url: `${VITE_APP_ENERGY}/carbonEmission/getThisYearEnergyMonitor`,
    method: 'post',
    data,
  });
}

// 当天能耗数据查询
export function todayElecWaterData(params) {
  params.buildId = 'ef6d4b1316684673ae110f87fcb506ae';
  return service({
    url: `${VITE_APP_ENERGY}/carbonEmission/getTodayEnergyMonitor`,
    method: 'post',
    data: params,
  });
}

//离线/在线设备数量
export function getDeviceStatus(data) {
  data.buildId = 'ef6d4b1316684673ae110f87fcb506ae';
  return service({
    url: `${VITE_APP_ENERGY}/energyMonitor/getDeviceMonitor`,
    method: 'post',
    data,
  });
}

//表具设备-水表
export function getWaterMeterData(data) {
  data.buildId = 'ef6d4b1316684673ae110f87fcb506ae';
  return service({
    url: `${VITE_APP_ENERGY}/energyMonitor/getWaterMonitorByBuild`,
    method: 'post',
    data,
  });
}
// 表具设备-电表
export function getElectricMeterData(data) {
  data.buildId = 'ef6d4b1316684673ae110f87fcb506ae';
  return service({
    url: `${VITE_APP_ENERGY}/energyMonitor/getElecMonitorByBuild`,
    method: 'post',
    data,
  });
}
