<script setup>
import Steps from '@/components/services/Steps';
import { api_send, api_register } from '@/utils/uePlayer/litAPI';
// import { queryFloorList, getMettingList } from '@/api/uc/sys.js'
import { reactive, ref, onMounted, computed } from 'vue';

import useAppstore from '@/hooks/useAppstore.js';
const { isLandscape } = useAppstore();

const props = defineProps({
  type: {
    type: String,
    default: 'floor',
  },
  entityId: {
    type: String,
    default: '',
  },
  showList: {
    type: Array,
    default: () => [],
  },
});
const emit = defineEmits(['selectFloor', 'selectBuilding']);
let buildHeight = []; // 计算获得楼层的高度
let activeIndex = -1;
let currentBuilding = {}; // 当前选中的楼层
const currentFloor = ref(''); // 当前的楼层
const currentBuildingName = ref('总览'); // 当前楼层的名字
let buildingList = reactive([
  {
    name: '皖能大厦',
    floorNum: '34',
    pointList: [
      { fullName: '-2', parkName: '皖能大厦' },
      { fullName: '-1', parkName: '皖能大厦' },
      { fullName: '1', parkName: '皖能大厦' },
      { fullName: '2', parkName: '皖能大厦' },
      { fullName: '3', parkName: '皖能大厦' },
      { fullName: '4', parkName: '皖能大厦' },
      { fullName: '5', parkName: '皖能大厦' },
      { fullName: '6', parkName: '皖能大厦' },
      { fullName: '7', parkName: '皖能大厦' },
      { fullName: '8', parkName: '皖能大厦' },
      { fullName: '9', parkName: '皖能大厦' },
      { fullName: '10', parkName: '皖能大厦' },
      { fullName: '11', parkName: '皖能大厦' },
      { fullName: '12', parkName: '皖能大厦' },
      { fullName: '13', parkName: '皖能大厦' },
      { fullName: '14', parkName: '皖能大厦' },
      { fullName: '15', parkName: '皖能大厦' },
      { fullName: '16', parkName: '皖能大厦' },
      { fullName: '17', parkName: '皖能大厦' },
      { fullName: '18', parkName: '皖能大厦' },
      { fullName: '19', parkName: '皖能大厦' },
      { fullName: '20', parkName: '皖能大厦' },
      { fullName: '21', parkName: '皖能大厦' },
      { fullName: '22', parkName: '皖能大厦' },
      { fullName: '23', parkName: '皖能大厦' },
      { fullName: '24', parkName: '皖能大厦' },
      { fullName: '25', parkName: '皖能大厦' },
      { fullName: '26', parkName: '皖能大厦' },
      { fullName: '27', parkName: '皖能大厦' },
      { fullName: '28', parkName: '皖能大厦' },
      { fullName: '29', parkName: '皖能大厦' },
      { fullName: '30', parkName: '皖能大厦' },
      { fullName: '31', parkName: '皖能大厦' },
      { fullName: '32', parkName: '皖能大厦' },
      { fullName: '33', parkName: '皖能大厦' },
    ],
  },
]);
// props.type == 'floor' ? this.getFloorList() : this.getMettingList()
calculateHeight(buildingList);

onMounted(() => {
  // 监听POI点被点击事件
  api_register('POI_ON_CLICK', (e) => {
    console.log(e);
  });
});

async function getFloorList() {
  // const { data } = await queryFloorList({ level: 1 })
  // calculateHeight(data)
  // console.log('------', buildHeight)
}
async function getMettingList() {
  // const { data } = await queryFloorList({
  //   level: 2,
  //   entityId: props.entityId,
  //   sceneName: 'meetingroom'
  // })
  // calculateHeight(data)
  // console.log('------', buildHeight)
}
function calculateHeight(data) {
  data.unshift({ name: '总览' });
  buildHeight = data.map((r) => r.pointList?.length * 60);
  buildingList = data;
}
function clickFloor(item) {
  SplitBuild(currentBuildingName.value, item.fullName);
  currentFloor.value = item.fullName;
  emit('selectFloor', item);
}
function selectBuilding(item, idx) {
  currentFloor.value = item.name;
  // if (item.name == currentBuildingName.value) {
  //   return // 未点击别的楼
  // }
  activeIndex = idx;
  currentBuildingName.value = item.name;
  currentBuilding = item;
  api_send('SwitchBoxMask', {
    able: false,
    actorType: 'BOXMASK',
    build: '皖能大厦',
  });
  if (idx == 0 && currentBuildingName.value == '总览') {
    showAllFloors();
    emit('selectBuilding', item);
  } else {
    api_send('SplitBuild', { build: item.name, floorNum: item.floorNum }, (e) => {
      // 隐藏楼层防止穿模
      api_send('SetActorsVisibility', {
        tag: 'louceng',
        type: ['louceng'],
        build: '皖能大厦',
        visible: false,
      });
    });
  }
}
// 楼宇拆解
function SplitBuild(buildid, floor) {
  const jsondata = {
    build: buildid, // 建筑物id (项目中约定)
    floorNum: floor, // 要拆解的楼层(1楼为1,地下一楼为-1)
  };
  // console.log('----', jsondata)
  let maskAble = false;
  if (Number(floor) < 0) {
    maskAble = true;
  }
  api_send('SwitchBoxMask', {
    able: maskAble,
    actorType: 'BOXMASK',
    build: '皖能大厦',
  });

  api_send('SplitBuild', jsondata, (e) => {
    // console.log(e)
    // 显示POI点
    // 后续优化方向: Type改为数组，可以同时显示给定类型的多种Actor
    const data = {
      build: '气象科技馆',
      floor: floor > 0 ? floor + 'F' : 'B' + Math.abs(floor),
      visible: false,
    };
    api_send('SetActorsVisibility', data, (e) => {
      console.log(e);
    });
  });
}
function showAllFloors() {
  console.log('------ 总览 ------');
  const jsondata = {};
  api_send('ShowAllFloors', jsondata, (e) => {
    console.log(e);
    // 隐藏楼层防止穿模
    api_send('SetActorsVisibility', {
      tag: 'louceng',
      type: ['louceng'],
      build: '皖能大厦',
      visible: false,
    });
    api_send('HidePOI', {}, (e) => {
      console.log(e);
    });
    api_send('ResetView', {}, (e) => {
      console.log(e);
    });
  });
}
const position = computed(() => {
  return {
    right: isLandscape.value ? '850px' : '60px',
    top: isLandscape.value ? 'initial' : '28%',
    bottom: isLandscape.value ? '100px' : 'initial',
  };
});
</script>

<template>
  <div class="steps-wrap" :style="position">
    <div v-for="(item, idx) in buildingList" :key="idx" class="building-container">
      <div
        v-ws="'build_' + item.name"
        class="building-wrap"
        :class="item.name == currentBuildingName ? 'selected' : ''"
        @click="selectBuilding(item, idx)"
      >
        <img v-if="item.name == currentBuildingName" src="@/assets/images/menu_bg2.png" class="bgImage isSelected" />
        <img v-else src="@/assets/images/menu_bg1.png" class="bgImage" />
        <span class="building-name">{{ item.name }}</span>
      </div>
      <el-scrollbar class="floor-wrap" :max-height="currentBuildingName === '总览' ? '0' : '800px'">
        <template v-for="(r, idx1) in item.pointList" :key="idx1">
          <Steps :list="item.pointList" :steps="r" :is-active="r.fullName == currentFloor">
            <span v-ws="item.name + '_' + r.fullName" class="floor" @click="clickFloor(r)">{{
              r.fullName + 'F' || r.name
            }}</span>
          </Steps>
        </template>
      </el-scrollbar>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.steps-wrap {
  pointer-events: initial;
  cursor: pointer;
  position: fixed;
  z-index: 1;
  pointer-events: initial;
  transform: translateY(-50%);
  opacity: 0.8;
  width: max-content;

  .building-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  .building-wrap {
    width: 245px;
    height: 70px;
    // background-color: rgba(53, 88, 157, 0.2);
    // transition: all .5s ease;
    // text-align: center;
    position: relative;
    margin-bottom: 8px;

    // &:hover,
    // &.selected {
    //   // background-color: rgba(53, 88, 157, 0.6);
    // }
    .bgImage {
      width: 245px;
      height: 70px;
      object-fit: fill;
      position: absolute;
      z-index: -1;

      &.isSelected {
        width: 264px;
        height: 80px;
        object-position: left -2px top 0px;
      }
    }

    .building-name {
      font-size: 26px;
      display: inline-block;
      width: 100%;
      text-align: center;
      line-height: 75px;
    }
  }

  .floor-wrap {
    width: 210px;
    transition: height 0.3s ease;

    .floor {
      font-size: 28px;
      font-weight: 400;
      display: inline-block;
      width: 180px;
      padding-left: 20px;
      height: 60px;
      line-height: 60px;
      text-align: center;
    }
  }
}
</style>
