import { useEnv } from './hooks/setting/useEnv';

const ICC_CONFIG_DEV = {
  username: 'TEST',
  password: 'Admin123',
  ClientId: 'CompanyName',
  ClientSecret: '42bec152-8f04-476a-9aec-e7d616ff3cb3',
};

const ICC_CONFIG_PROD = {
  username: 'system',
  password: 'qxj@2023',
  ClientId: 'hexin',
  ClientSecret: 'f9b4a207-3e0e-4c27-884a-08b8fc6b6685',
};

const ICC_CONFIG = useEnv('useMock') ? ICC_CONFIG_DEV : ICC_CONFIG_PROD;
console.log('ICC_CONFIG', ICC_CONFIG);
export { ICC_CONFIG };
