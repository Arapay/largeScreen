<template>
  <div class="layout-nav">
    <span
      v-for="routeItem in routeList"
      :key="routeItem.path"
      v-ws="routeItem.path"
      class="nav-item"
      :class="[route.path == routeItem.path ? 'active' : '']"
      @click="toView(routeItem)"
    >
      <i class="icon" :class="`nav-icon-${routeItem.icon}`" />
      {{ routeItem.name }}
    </span>
  </div>
</template>
<script setup>
import { reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const route = useRoute();
const router = useRouter();
const routeList = reactive([
  {
    path: '/dashboard/index',
    name: '概况',
    icon: '01',
  },
  {
    path: '/personnel/index',
    name: '人员',
    icon: '02',
  },
  {
    path: '/car/index',
    name: '车辆',
    icon: '03',
  },
  {
    path: '/device/index',
    name: '设备',
    icon: '04',
  },
  {
    path: '/security/index',
    name: '安防',
    icon: '05',
  },
  {
    path: '/energy/index',
    name: '能耗',
    icon: '06',
  },
  {
    path: '/fire/index',
    name: '消防',
    icon: '07',
  },
  {
    path: '/affair/index',
    name: '事件',
    icon: '08',
  },
]);

function toView(route) {
  router.push(route.path);
}
</script>
<style lang="scss" scoped>
.layout-nav {
  width: 100%;
  height: 146px;
  background: url(@/assets/project/nav_bg.png);
  background-repeat: no-repeat;
  background-size: 2160px;
  background-position: top center;
  margin-top: -196px;
  font-size: 40px;
  display: flex;
  justify-content: center;
  padding: 80px 0;
  font-weight: 400;
  color: #ffffff;
  box-sizing: content-box;
  pointer-events: initial;
  .nav-item {
    position: relative;
    width: 114px;
    height: 114px;
    background-image: url(@/assets/project/navitem_bg.png);
    background-repeat: no-repeat;
    text-align: center;
    padding-top: 112px;
    cursor: pointer;
    margin: 0 53px;
    &.active,
    &:hover {
      background-image: url(@/assets/project/navitem_bg_active.png);
    }
    .icon {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      background-position: center;
      background-repeat: no-repeat;
      &.nav-icon-01 {
        background-image: url(@/assets/project/nav_icon_01.png);
      }
      &.nav-icon-02 {
        background-image: url(@/assets/project/nav_icon_02.png);
      }
      &.nav-icon-03 {
        background-image: url(@/assets/project/nav_icon_03.png);
      }
      &.nav-icon-04 {
        background-image: url(@/assets/project/nav_icon_04.png);
      }
      &.nav-icon-05 {
        background-image: url(@/assets/project/nav_icon_05.png);
      }
      &.nav-icon-06 {
        background-image: url(@/assets/project/nav_icon_06.png);
      }
      &.nav-icon-07 {
        background-image: url(@/assets/project/nav_icon_07.png);
      }
      &.nav-icon-08 {
        background-image: url(@/assets/project/nav_icon_08.png);
      }
    }
  }
}
</style>
