// 大华平台接口
import { requestGenerator } from '@/utils/request';
import { ElMessage } from 'element-plus';
import { useEnv } from '@/hooks/setting/useEnv.js';
const EVN = useEnv();
const isMock = useEnv('useMock');
const mockURL = useEnv('mockUrl');

function requestInterceptors() {
  return [
    (config) => {
      const { useMock } = config;
      if (useMock) {
        config.baseURL = mockURL;
      }
      const token = localStorage.getItem('ICC_TOKEN') || '';
      if (token) {
        config.headers['Authorization'] = token;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  ];
}

function responseInterceptors() {
  return [
    (response) => {
      const res = response.data;
      if (res.success) {
        return res.data || res.code;
      } else {
        ElMessage({
          message: res.errMsg || 'Error',
          type: 'error',
          duration: 3 * 1000,
        });
      }
    },
    (error) => {
      const msg = error.message;
      ElMessage({
        message: msg,
        type: 'error',
        duration: 3 * 1000,
      });
      return Promise.reject(error);
    },
  ];
}
const service = requestGenerator(EVN['VITE_ICC_API'], requestInterceptors, responseInterceptors);

// RSA加密
function encrypte(value, publicKey) {
  publicKey = '-----BEGIN PUBLIC KEY-----\n' + publicKey + '\n-----END PUBLIC KEY-----';
  publicKey = forge.pki.publicKeyFromPem(publicKey);
  return forge.util.encode64(
    publicKey.encrypt(value, 'RSAES-PKCS1-V1_5', {
      md: forge.md.sha1.create(),
      mgf1: {
        md: forge.md.sha1.create(),
      },
    }),
  );
}

// 获取公钥
export function getPublicKey() {
  return service({
    url: '/evo-oauth/1.0.0/oauth/public-key',
    method: 'get',
  });
}

/**
 * 获取鉴权信息
 * @param {{
 *  grant_type: 'password' | 'client_credentials',
 *  client_id: string,
 *  client_secret: string,
 *  username: string,
 *  password: string,
 *  public_key: string
 * }} data
 */
export function getToken(data) {
  const { grant_type, username, password, public_key } = data;
  if (grant_type === 'password') {
    data.username = encrypte(username, public_key);
    data.password = encrypte(password, public_key);
  }
  return service({
    url: '/evo-oauth/1.0.0/oauth/extend/token',
    method: 'post',
    data,
  });
}

/**
 * 刷新token
 * @param {{
 *  client_id: string,
 *  client_secret: string,
 *  refresh_token: string
 * }} data
 * @returns
 */
export function refreshToken(data) {
  return service({
    url: '/evo-oauth/1.0.0/oauth/extend/refresh/token',
    method: 'post',
    data: {
      grant_type: 'refresh_token',
      ...data,
    },
  });
}

export function getVisitorCount(data) {
  return service({
    url: '/evo-visitor/1.0.0/card/visitor/visitorCount',
    method: 'post',
    data,
    useMock: isMock,
  });
}

export function getParkinglotStat() {
  return service({
    url: '/ipms/parkinglot/stat',
    method: 'get',
    useMock: isMock,
  });
}

/**
 * 获取车辆进出数据
 * @param {{
 *  enterTimeStrLeft: string,
 *  enterTimeStrRight: string,
 *  exitTimeStrLeft: string,
 *  exitTimeStrRight: string
 * }} params
 * @returns
 */
export function getCarInoutData(params) {
  const data = {
    url: '/ipms/caraccess/find/his',
    method: 'get',
    params: params,
    useMock: isMock,
  };
  return service(data);
}

export function getDeviceList(data = {}) {
  return service({
    url: '/evo-brm/1.2.0/device/subsystem/page',
    method: 'post',
    data,
  });
}

export function getCarPassData(params) {
  return service({
    url: '/ipms/carcapture/find/conditions',
    method: 'get',
    params,
  });
}

// 获取门禁状态统计信息
export function getGateInfo() {
  return service({
    url: '/evo-accesscontrol/1.0.0/card/accessControl/overview/devInfo',
    method: 'get',
    useMock: isMock,
  });
}

// 门禁进出统计
/**
 *
 *
deptId:1
endTime:"2023-12-08 23:59:59"
startTime:"2023-12-08 00:00:00"
type:"1"
 *
 * @param {*} params
 * @returns
 */
export function getGateInout(data) {
  return service({
    url: '/evo-accesscontrol/1.0.0/card/accessControl/overview/inout',
    method: 'post',
    data,
    useMock: isMock,
  });
}

// 车流量统计
export function getParkSurvey(params) {
  return service({
    url: '/ipms/parkSurvey/carInOutSurvey',
    method: 'get',
    params,
    useMock: isMock,
  });
}

// 考勤记录
export function getRecordPage(data) {
  return service({
    url: '/evo-attendance/1.0.0/attendance/record/page',
    method: 'post',
    data,
  });
}

// 考勤分析
export function getResultPage(data) {
  return service({
    url: '/evo-attendance/1.0.0/attendance/result/page',
    method: 'post',
    data,
  });
}

// 门禁开门
/**
 *
 * @param {{
 *  channelCodeList: string[]
 * }} data
 * @returns
 */
export function openDoor(data) {
  return service({
    url: '/evo-accesscontrol/1.0.0/card/accessControl/channelControl/openDoor',
    method: 'post',
    data,
  });
}

// 门禁关门
/**
 *
 * @param {{
 *  channelCodeList: string[]
 * }} data
 * @returns
 */
export function closeDoor(data) {
  return service({
    url: '/evo-accesscontrol/1.0.0/card/accessControl/channelControl/closeDoor',
    method: 'post',
    data,
  });
}

// 获取所有门禁设备列表
export function getGateList() {
  return service({
    url: '/evo-accesscontrol/1.0.0/card/accessControl/channelControl/channel/page',
    method: 'post',
    useMock: isMock,
    data: {
      pageNum: 1,
      pageSize: 300,
      allowThirdDevice: true,
      orgCode: '001',
      needPagination: true,
    },
  });
}

// 获取门禁记录
export function getGateRecord(data) {
  return service({
    url: '/evo-accesscontrol/1.0.0/card/accessControl/swingCardRecord/bycondition/combined',
    method: 'post',
    useMock: isMock,
    data,
  });
}

// 获取近7天访客统计
export function getSavenVisitor() {
  return service({
    url: '/evo-visitor/1.0.0/overview/visitor-statistics/seven-day',
    method: 'get',
    useMock: isMock,
  });
}

// 获取近7天访客统计
export function getMonthVisitor() {
  return service({
    url: '/evo-visitor/1.0.0/overview/visitor-statistics/month',
    method: 'get',
    useMock: isMock,
  });
}

/**
 * 获取人脸识别统计
 * @param {{
 *  startTime: string,
 *  endTime: string,
 *  groupId: 99999,
 *  type: 1 | 2 | 3,
 * }} data
 * @returns
 */
export function getRecognition(data) {
  return service({
    url: '/evo-face/1.1.0/recognition/statistics',
    method: 'post',
    data,
    useMock: isMock,
  });
}

export function getCaraccessCount(params) {
  return service({
    url: '/ipms/caraccess/find/hisCount',
    method: 'get',
    params,
    useMock: isMock,
  });
}
