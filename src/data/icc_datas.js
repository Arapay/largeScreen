import * as ICCAPI from '@/api/icc';
import { ICC_CONFIG } from '@/config';

function saveToken(res) {
  const { token_type, access_token } = res;
  const token = `${token_type} ${access_token}`;
  localStorage.setItem('ICC_TOKEN', token);
}

class IccDatas {
  cache = new Map();
  constructor() {
    setInterval(() => {
      this.checkTimeLimit();
    }, 1000 * 60 * 10); // 10分钟检查一次缓存是否过期
  }

  async init() {
    const { username, password, ClientId, ClientSecret } = ICC_CONFIG;
    const { getPublicKey, getToken, refreshToken } = ICCAPI;
    try {
      const publicKeyRes = await getPublicKey();
      const { publicKey } = publicKeyRes.publicKey;

      const tokenRes = await getToken({
        grant_type: 'password',
        client_id: ClientId,
        client_secret: ClientSecret,
        username,
        password,
        public_key: publicKey,
      });
      saveToken(tokenRes);
      let { refresh_token } = tokenRes;
      const refreshTokenHandle = async () => {
        const refreshRes = await refreshToken({
          client_id: ClientId,
          client_secret: ClientSecret,
          refresh_token,
        });
        saveToken(refreshRes);
        ({ refresh_token } = refreshRes);
        setTimeout(refreshTokenHandle, 5 * 60 * 1000);
      };
      setTimeout(refreshTokenHandle, 5 * 60 * 1000);
    } catch (error) {
      console.error(error);
    }
  }

  getData(api, params = null, cacheTime = 0) {
    const request = ICCAPI[api];
    if (!request) {
      Promise.reject('api not found');
    }
    const key = `${api}_${JSON.stringify(params)}`;
    if (this.cache.has(key)) {
      const cacheData = this.cache.get(key);
      if (cacheData.exp > Date.now()) {
        return Promise.resolve(cacheData.data);
      } else {
        this.cache.delete(key);
        return this.getData(api, params, cacheTime);
      }
    }
    return new Promise((resolve, reject) => {
      request(params).then((res) => {
        if (cacheTime > 0) {
          const cacheData = {
            exp: Date.now() + cacheTime,
            data: res,
          };
          this.cache.set(key, cacheData);
        }
        resolve(res);
      });
    });
  }

  checkTimeLimit() {
    this.cache.forEach((value, key) => {
      if (value.exp < Date.now()) {
        this.cache.delete(key);
      }
    });
  }
}

export default new IccDatas();
