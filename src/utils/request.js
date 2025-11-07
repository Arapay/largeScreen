/* eslint-disable no-prototype-builtins */
import axios from 'axios';
import { ElMessage } from 'element-plus';
// import store from '@/store';
import router from '@/router';
const { NODE_ENV, VITE_API_URL } = import.meta.env;

let is302count = 0;

function requestInterceptors() {
  return [
    (config) => {
      // do something before request is sent
      // 如果是get请求 参数增加时间戳，否则ie可能会不走服务器从缓存拿数据
      if (config.method.toLowerCase() === 'get') {
        const t = new Date().getTime();
        if (config.params) {
          config.params['t'] = t;
        } else {
          if (config.url.indexOf('?') > -1) {
            config.url += `&t=${t}`;
          } else {
            config.url += `?t=${t}`;
          }
        }
      }
      return config;
    },
    (error) => {
      // console.log(error)
      return Promise.reject(error);
    },
  ];
}

function responseInterceptors() {
  return [
    (response) => {
      const res = response.data;
      if (res.status !== '1') {
        let { msg } = res;
        if (res.hasOwnProperty('actionModel') && res.actionModel.hasOwnProperty('descr')) {
          msg = res.actionModel.descr;
        }
        if (res.status === '302') {
          router.push('/login');
        }
        if (res.status === '500') {
          // 500错误
          ElMessage({
            message: msg || 'Error',
            type: 'error',
            duration: 3 * 1000,
          });
          // store.dispatch('user/error500')
        } else if (res.status === '404') {
          // 404错误
          ElMessage({
            message: '404',
            type: 'error',
            duration: 3 * 1000,
          });
          // store.dispatch('user/error404')
        } else {
          if (res.code != 1) {
            ElMessage({
              message: msg || 'Error',
              type: 'error',
              duration: 3 * 1000,
            });
          }
        }
        return res;
      } else {
        return res;
      }
    },
    (error) => {
      // console.log('err' + error) // for debug
      let msg = error.message;
      if (error.response) {
        // console.log(error.response)
        if (error.response.status === 302 && NODE_ENV === 'production') {
          is302count++;
          msg = '登录状态失效，请重新登录！';
          if (is302count <= 1) {
            // store.dispatch('user/logoutResetInfos');
            ElMessage({
              message: msg,
              type: 'error',
              duration: 3 * 1000,
              onClose: function () {
                is302count = 0;
              },
            });
          }
          if (error.response.status === 500) {
            ElMessage({
              message: msg || 'Error',
              type: 'error',
              duration: 3 * 1000,
            });
          }
          if (error.response.status === 404) {
            ElMessage({
              message: '404',
              type: 'error',
              duration: 3 * 1000,
            });
          }
        }

        return Promise.reject(error);
      }
    },
  ];
}

export function requestGenerator(
  baseURL = VITE_API_URL,
  requestInterceptorsHandle = requestInterceptors,
  responseInterceptorsHandle = responseInterceptors,
) {
  const service = axios.create({
    baseURL: baseURL,
    withCredentials: true,
    timeout: 60000,
  });
  // request interceptor
  if (requestInterceptorsHandle) {
    service.interceptors.request.use(...requestInterceptorsHandle());
  } else {
    service.interceptors.request.use(...requestInterceptors());
  }

  // response interceptor
  if (responseInterceptorsHandle) {
    service.interceptors.response.use(...responseInterceptorsHandle());
  } else {
    service.interceptors.response.use(...responseInterceptors());
  }

  return service;
}

const service = requestGenerator();

// get请求
export const $getReq = (url, params) => {
  return service({
    url: url,
    method: 'get',
    params: params,
  });
};

// post请求
export const $postReq = (url, data) => {
  return service({
    url: url,
    method: 'post',
    data: data,
  });
};

export default service;
