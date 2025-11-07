<template>
  <ModuleBox :title="title">
    <!-- <ul class="warn_info">
      <li v-for="item in types" :key="item.code" v-ws="item.code" class="alert-type" @click="switchAlertList(item)">
        <p :class="item.class">{{ item.number }}</p>
        <div class="warn_info_item">
          <img :src="item.img" alt="" />
          <span>{{ item.name }}</span>
        </div>
      </li>
    </ul> -->
    <div class="warn_list_wrap" :style="{ height: scrollHeight }">
      <div class="list_wrap" :style="{ height: scrollHeight }">
        <Info
          v-for="item in displayAlertList"
          :key="item.id"
          :title="item.title"
          :date="item.date"
          :content="item.content"
          :status="item.status"
          @click="$emit('goTo', item)"
        />
      </div>
    </div>
  </ModuleBox>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue';
import ModuleBox from '@/components/libs/ModuleBox.vue';
import Info from './info.vue';

const warnLevel3 = new URL('@/assets/project/icon_14.png', import.meta.url).href;
const warnLevel2 = new URL('@/assets/project/icon_15.png', import.meta.url).href;
const warnLevel1 = new URL('@/assets/project/icon_12.png', import.meta.url).href;
const warnLevel0 = new URL('@/assets/project/icon_13.png', import.meta.url).href;

defineEmits(['goTo']);

const props = defineProps({
  showInfoNum: {
    // 展示告警信息的个数
    type: Number,
    default: 2,
  },
  alertList: {
    type: Object,
    default: () => {
      return {
        critical: [],
        important: [],
        normal: [],
        notice: [],
      };
    },
  },
  activeAlertType: {
    type: String,
    default: 'critical',
  },
  title: {
    type: String,
    default: '告警列表',
  },
});

const alertTypes = reactive({
  critical: { code: 'critical', name: '严重', class: 'warn_info_one', img: warnLevel3, number: 0 },
  important: { code: 'important', name: '重要', class: 'warn_info_two', img: warnLevel2, number: 0 },
  normal: { code: 'normal', name: '一般', class: 'warn_info_three', img: warnLevel1, number: 0 },
  notice: { code: 'notice', name: '提示', class: 'warn_info_four', img: warnLevel0, number: 0 },
});

const activeType = ref('');

const scrollHeight = computed(() => {
  return props.showInfoNum * 109 + props.showInfoNum * 20 + 'px';
});

function switchAlertList(alert) {
  activeType.value = alert.code;
}

const displayAlertList = computed(() => {
  return props.alertList[activeType.value];
});

const types = computed(() => {
  const types = { ...alertTypes };
  for (const key in alertTypes) {
    if (props.alertList[key]) {
      types[key].number = props.alertList[key].length;
    }
  }
  return types;
});

onMounted(() => {
  activeType.value = props.activeAlertType;
});
</script>

<style lang="scss" scoped>
.warn_info {
  pointer-events: initial;
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  .warn_info_one {
    font-weight: 400;
    color: #f55d3a;
    font-size: 40px;
    text-indent: 30px;
  }
  .warn_info_two {
    font-weight: 400;
    color: #e1cd25;
    font-size: 40px;
    text-indent: 30px;
  }
  .warn_info_three {
    font-weight: 400;
    color: #20e0ca;
    font-size: 40px;
    text-indent: 30px;
  }
  .warn_info_four {
    font-weight: 400;
    color: #20e091;
    font-size: 40px;
    text-indent: 30px;
    padding-right: 27px;
  }
  .warn_info_item {
    margin-top: 9px;
    font-size: 28px;
    img {
      width: 32px;
      height: 32px;
      vertical-align: middle;
    }
    span {
      display: inline-block;
      color: white;
      font-weight: 300;
      vertical-align: middle;
      margin-left: 7px;
    }
  }
  .alert-type {
    cursor: pointer;
    width: 140px;
    height: 120px;
    border-radius: 10%;
    padding: 4px 0;
    margin: auto;
    text-align: center;
  }
  .alert-type:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
}
.warn_list_wrap {
  margin-top: 20px;
  width: 100%;
  height: 400px;
  overflow: hidden;
  pointer-events: initial;

  .list_wrap {
    width: calc(100% + 17px);
    height: 200px;
    overflow-x: hidden;
    overflow-y: auto;
  }
}
</style>
