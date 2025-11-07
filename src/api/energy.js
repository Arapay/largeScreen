import { requestGenerator } from '@/utils/request';
const { VITE_APP_ENERGY } = import.meta.env;
const service = requestGenerator('');
export function getEnergyDataByBuildId(data) {
  return service({
    url: `${VITE_APP_ENERGY}/energyData/findValueByBuildId`,
    method: 'post',
    data,
  });
}

export function getEnergyWaterRank(data) {
  return service({
    url: `${VITE_APP_ENERGY}/energyMonitor/ksh/getBuildRankWithWater`,
    method: 'post',
    data,
  });
}
export function getEnergyElecRank(data) {
  return service({
    url: `${VITE_APP_ENERGY}/energyMonitor/ksh/getBuildRankWithElec`,
    method: 'post',
    data,
  });
}
