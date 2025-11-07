import { createProdMockServer } from 'vite-plugin-mock-ext/es/createProdMockServer';
import { MockMethod } from 'vite-plugin-mock-ext';
import { useEnv } from '@/hooks/setting/useEnv.js';

const modules = import.meta.glob('./**/*.ts', { eager: true });

const mockModules = [];
Object.keys(modules).forEach((key) => {
  if (key.includes('/_')) {
    return;
  }

  mockModules.push(...modules[key].default);
});

/**
 * Used in a production environment. Need to manually import all modules
 */
export function setupProdMockServer() {
  createProdMockServer(createMockData(mockModules));
}

function createMockData(mockData) {
  const mockUrl = useEnv('mockUrl');
  mockData.forEach((mockDataItem) => {
    mockDataItem.url = mockUrl + mockDataItem.url;
  });
  return mockData;
}
