import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { join } from 'path';

import VueDevTools from 'vite-plugin-vue-devtools';
import { viteMockServe } from 'vite-plugin-mock-ext';
import { booleanEnv } from './src/hooks/setting/useEnv.js';

const plugins = [vue(), VueDevTools()];
// mock插件，创建mock服务
const mockPlugin = (isPord, mockUrl) => {
  return viteMockServe({
    ignore: /^_/,
    mockPath: 'mock',
    mockUrl: mockUrl,
    localEnabled: !isPord,
    prodEnabled: isPord,
    injectCode: `
      import { setupProdMockServer } from '../mock/_createProductionServer';

      setupProdMockServer();
      `,
  });
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isPord = env.NODE_ENV === 'production';
  const { VITE_USE_MOCK, VITE_MOCK_URL, VITE_ICC_API, VITE_APP_ENERGY } = env;

  if (booleanEnv(VITE_USE_MOCK)) {
    plugins.push(mockPlugin(isPord, VITE_MOCK_URL));
  }

  return {
    // base: '/screen',
    plugins,
    server: {
      port: 5173,
      open: false,
      proxy: {
        // 大华测试环境
        [VITE_ICC_API]: {
          target: `http://124.160.33.135:4078/evo-apigw`,
          // target: `https://192.168.170.3/evo-apigw`,
          changeOrigin: true,
          rewrite: (path) => path.replace(`^${VITE_ICC_API}`, ''),
        },
        [VITE_APP_ENERGY]: {
          target: `http://192.168.100.56:8089/energy`,
          changeOrigin: true,
          rewrite: (path) => {
            const regex = RegExp(`^${VITE_APP_ENERGY}`, 'i');
            return path.replace(regex, '');
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': join(__dirname, 'src'),
      },
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "./src/styles/global.scss";',
        },
      },
    },
  };
});
