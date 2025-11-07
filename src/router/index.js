import { createRouter, createWebHashHistory } from 'vue-router';
import LayoutIndex from '@/layout';
// import LoginPage from '@/views/login'

/**
 * constantRoutes
 * 用户默认可以访问的页面
 * 默认路由不需要配置
 */
export const constantRoutes = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  // {
  //   path: '/login',
  //   component: LoginPage
  // },
  {
    path: '/dashboard',
    component: LayoutIndex,
    redirect: '/dashboard/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/dashboard/index.vue'),
        name: 'DashboardIndex',
      },
    ],
  },
  {
    path: '/personnel',
    component: LayoutIndex,
    redirect: '/personnel/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/personnel/index.vue'),
        name: 'PersonnelIndex',
      },
    ],
  },
  {
    path: '/car',
    component: LayoutIndex,
    redirect: '/car/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/car/index.vue'),
        name: 'CarIndex',
      },
    ],
  },
  {
    path: '/device',
    component: LayoutIndex,
    redirect: '/device/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/device/index.vue'),
        name: 'DeviceIndex',
      },
    ],
  },
  {
    path: '/security',
    component: LayoutIndex,
    redirect: '/security/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/security/index.vue'),
        name: 'SecurityIndex',
      },
    ],
  },
  {
    path: '/energy',
    component: LayoutIndex,
    redirect: '/energy/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/energy/index.vue'),
        name: 'EnergyIndex',
      },
    ],
  },
  {
    path: '/fire',
    component: LayoutIndex,
    redirect: '/fire/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/fire/index.vue'),
        name: 'FireIndex',
      },
    ],
  },
  {
    path: '/affair',
    component: LayoutIndex,
    redirect: '/affair/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/affair/index.vue'),
        name: 'AffairIndex',
      },
    ],
  },
  // {
  //   path: '/404',
  //   component: () => import('@/views/error-page/404'),
  // },
  // // 404 page must be placed at the end !!!
  // { path: '*', redirect: '/404' },
];

/**
 * asyncRoutes 完整的动态路由表
 * 根据后台配置的列表进行过滤，决定是否要进行展示
 * 进行配置的时候请按照对应格式配置路由信息
 * - path: 路径地址【唯一】
 * - meta: 配置右侧Nav
 *   - name: button名字
 *   - icon: button图标
 *   - rootPath: 点击跳转链接 & active 判断条件
 * - children
 *   - meta: 配置 bottomNav【配置meta后，它会作为底部 bottomNav 的列表被展示出来】
 *     - _name: button名字【不要使用name最为key,会把上层的 meta.name 覆盖!】
 *     - _path: 跳转路径
 */
// export const asyncRoutes = [
//   // -------- 能耗 --------
//   {
//     path: '/energy',
//     component: LayoutIndex,
//     redirect: '/energy/index',
//     meta: {
//       name: '能耗',
//       icon: '19',
//       rootPath: '/energy/index'
//     },
//     children: [
//       {
//         path: 'index',
//         components: {
//           default: () => import('@/views/energy/index.vue'),
//           extend: () => import('@/views/energy/extend.vue')
//         },
//         name: 'EnergyIndex'
//       },
//       {
//         path: 'floor',
//         components: {
//           default: () => import('@/views/energy/floor.vue'),
//           extend: () => import('@/views/energy/extend.vue')
//         },
//         name: 'EnergyBuild'
//       }
//     ]
//   },
//   // -------- 安防 --------
//   {
//     path: '/security',
//     component: LayoutIndex,
//     redirect: '/security/index',
//     meta: {
//       name: '安防',
//       icon: '21',
//       rootPath: '/security/index'
//     },
//     children: [
//       {
//         path: 'index',
//         component: () => import('@/views/security/index.vue'),
//         name: 'SecurityIndex',
//         meta: {
//           _name: '视频监控',
//           _url: '/security/index',
//           rootPath: '/security/index'
//         }
//       },
//       {
//         path: 'gate',
//         component: () => import('@/views/security/gate.vue'),
//         name: 'SecurityGate',
//         meta: {
//           _name: '门禁闸机',
//           _url: '/security/gate',
//           rootPath: '/security/index'
//         }
//       },
//       {
//         path: 'park',
//         component: () => import('@/views/security/park.vue'),
//         name: 'SecurityPark',
//         meta: {
//           _name: '停车场',
//           _url: '/security/park',
//           rootPath: '/security/index'
//         }
//       },
//       {
//         path: 'fire',
//         component: () => import('@/views/security/fire.vue'),
//         name: 'SecurityFire',
//         meta: {
//           _name: '消防',
//           _url: '/security/fire',
//           rootPath: '/security/index'
//         }
//       }
//     ]
//   },
//   // -------- 会议 --------
//   {
//     path: '/meeting',
//     component: LayoutIndex,
//     redirect: '/meeting/index',
//     meta: {
//       name: '会议',
//       icon: '22',
//       rootPath: '/meeting/index'
//     },
//     children: [
//       {
//         path: 'index',
//         component: () => import('@/views/meeting/index.vue'),
//         name: 'MeetingIndex'
//       }
//     ]
//   },
//   // -------- 展馆 --------
//   {
//     path: '/exhibition',
//     component: LayoutIndex,
//     redirect: '/exhibition/index',
//     meta: {
//       name: '展馆',
//       icon: '47',
//       rootPath: '/exhibition/index'
//     },
//     children: [
//       {
//         path: 'index',
//         component: () => import('@/views/exhibition/index.vue'),
//         name: 'ExhibitionIndex'
//       }
//     ]
//   },
//   // -------- 运营 --------
//   {
//     path: '/operate',
//     component: LayoutIndex,
//     redirect: '/operate/index',
//     meta: {
//       name: '运营',
//       icon: '25',
//       rootPath: '/operate/index'
//     },
//     children: [
//       {
//         path: 'index',
//         component: () => import('@/views/operate/index.vue'),
//         name: 'OperateIndex',
//         meta: {
//           _name: '物业分析',
//           _url: '/operate/index',
//           rootPath: '/operate/index'
//         }
//       },
//       {
//         path: 'control',
//         component: () => import('@/views/operate/control.vue'),
//         name: 'OperateControl',
//         meta: {
//           _name: '运维管控',
//           _url: '/operate/control',
//           rootPath: '/operate/index'
//         }
//       }
//     ]
//   },
//   // -------- 机房 --------
//   {
//     path: '/machine_room',
//     component: LayoutIndex,
//     redirect: '/machine_room/index',
//     meta: {
//       name: '机房',
//       icon: '20',
//       rootPath: '/machine_room/index'
//     },
//     children: [
//       {
//         path: 'index',
//         component: () => import('@/views/machineRoom/index.vue'),
//         name: 'MachineRoom'
//       }
//     ]
//   }
// ]

const router = createRouter({
  history: createWebHashHistory(),
  routes: constantRoutes,
});

export default router;
