import { useAppStore } from '@/store/appStore';
import { computed, reactive } from 'vue';

const useAppstore = () => {
  const appStore = useAppStore();

  const getData = () => {
    return appStore;
  };

  const isLandscape = computed(() => {
    return appStore.isLandscape;
  });

  return {
    getData,
    isLandscape,
  };
};

export default useAppstore;
