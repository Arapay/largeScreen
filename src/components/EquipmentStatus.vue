<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import GaugeProcess from '@/components/services/GaugeProgress.vue';
import AirBlockNoCircle from '@/components/services/AirBlockNoCircle.vue';
import { getDeviceStatus, getWaterMeterData, getElectricMeterData } from '@/api/elewater.js';
export default {
  components: { AirBlockNoCircle, ModuleBox, GaugeProcess },
  data() {
    return {
      equipment: {
        name: '设备总数',
        total: 91,
        unit: '台',
        max: 262,
      },
      gau1: {
        value: {
          name: '在线设备',
          value: 230,
        },
        color: {
          type: 'linear',
          x: 0.2,
          y: 1,
          x2: 0,
          y2: 0,
          colorStops: [
            {
              offset: 0,
              color: '#67B6FF',
            },
            {
              offset: 0.46,
              color: '#67B6FF',
            },
            {
              offset: 0.82,
              color: '#28D4AE',
            },
            {
              offset: 1,
              color: '#28D4AE',
            },
          ],
        },
      },
      gau2: {
        value: {
          name: '离线设备',
          value: 32,
        },
        color: {
          type: 'linear',
          x: 0.2,
          y: 1,
          x2: 0,
          y2: 0,
          colorStops: [
            {
              offset: 0,
              color: '#67B6FF',
            },
            {
              offset: 0.46,
              color: '#67B6FF',
            },
            {
              offset: 0.82,
              color: '#28D4AE',
            },
            {
              offset: 1,
              color: '#28D4AE',
            },
          ],
        },
      },
      config: {
        one: {
          title: '智能电表',
          imgName: 'ai_shock',
          bgStyle: {
            border: '2px solid #67B6FF',
            background: 'linear-gradient(0deg, rgba(14, 79, 124, 0.3) 0%, rgba(22,76,185,0) 100%)',
          },
          dataStyle: {},
          data: 25,
        },
        two: {
          title: '智能水表',
          imgName: 'ai_water',
          bgStyle: {
            border: '2px solid #0FCFFE',
            background: 'linear-gradient(0deg, rgba(14, 159, 195, 0.3) 0%, rgba(15,207,254,0) 100%)',
          },
          dataStyle: {},
          data: 25,
        },
        three: {
          title: '智能燃气表',
          imgName: 'ai_ele',
          bgStyle: {
            border: '2px solid #17D594',
            background: 'linear-gradient(0deg, rgba(12, 134, 100, 0.3) 0%, rgba(23,213,148,0) 100%)',
          },
          dataStyle: {},
        },
      },
    };
  },
  computed: {
    numArr() {
      const { equipment } = this;
      return `0000${equipment.total}`.slice(-4).split('');
    },
  },
  // mounted() {
  //   this.fetchData();
  // },
  methods: {
    async fetchData() {
      // fetch data
      try {
        const response = await getDeviceStatus({});
        this.gau1.value.value = response.data.onlineNum;
        this.gau2.value.value = response.data.offlineNum;
        this.equipment.total = response.data.onlineNum + response.data.offlineNum;
        const waterResponse = await getWaterMeterData({});
        const elecResponse = await getElectricMeterData({});
        this.config.one.data = elecResponse.data.onlineNum + elecResponse.data.offlineNum;
        this.config.two.data = waterResponse.data.onlineNum + waterResponse.data.offlineNum;
        // console.log(waterResponse);
        // console.log(elecResponse);
      } catch (error) {
        console.error(error);
      }
    },
  },
};
</script>

<template>
  <ModuleBox title="设备状态" width="100%" height="570px">
    <div class="dev-gau">
      <div class="gau">
        <Gauge-process :data-obj="gau1.value" :progress-color="gau1.color" :max="equipment.max" />
      </div>
      <div class="gau">
        <div class="total-box">
          <p class="title">{{ equipment.name }}</p>
          <div class="total">
            <div v-for="(item, idx) in numArr" :key="idx" class="border">
              <div class="background">
                <div :class="['num-card', `num${item}`]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="gau">
        <Gauge-process :data-obj="gau2.value" :progress-color="gau2.color" :max="equipment.max" />
      </div>
    </div>
    <div class="table-eq">
      <AirBlockNoCircle
        class="eq"
        :title="config.one.title"
        :img-name="config.one.imgName"
        :bg-style="config.one.bgStyle"
        :data-style="config.one.dataStyle"
        :data="config.one.data"
        size="small"
      />
      <AirBlockNoCircle
        class="eq"
        :title="config.two.title"
        :img-name="config.two.imgName"
        :bg-style="config.two.bgStyle"
        :data-style="config.two.dataStyle"
        :data="config.two.data"
        size="small"
      />
      <!-- <AirBlockNoCircle
        class="eq"
        :title="config.three.title"
        :img-name="config.three.imgName"
        :bg-style="config.three.bgStyle"
        :data-style="config.three.dataStyle"
        data="25"
        size="small"
      /> -->
    </div>
  </ModuleBox>
</template>

<style lang="scss" scoped>
.table-eq {
  width: 100%;
  display: flex;
  justify-content: space-around;
  margin-top: 40px;
  .eq {
    width: 245px;
    height: 176px;
  }
}

.dev-gau {
  width: 100%;
  display: flex;
  margin-top: 60px;
  justify-content: center;
  .gau {
    // flex: 1;
    &:nth-child(2) {
      flex: 1;
    }
    .total-box {
      text-align: center;
      .title {
        font-size: 32px;
        color: #6eccfc;
      }
      .total {
        // width: 58px;
        height: 102px;
        margin-top: 20px;
        display: flex;
        justify-content: center;
        gap: 8px;
        .border {
          border: 2px solid #0398e5;
          .background {
            background-color: rgba(3, 152, 229, 0.43);
            margin: 4px;
            .num-card {
              width: 58px;
              height: 90px;
              object-fit: fill;
            }
            .num0 {
              background: url('@/assets/project/number/0.png') no-repeat center;
            }
            .num1 {
              background: url('@/assets/project/number/1.png') no-repeat center;
            }
            .num2 {
              background: url('@/assets/project/number/2.png') no-repeat center;
            }
            .num3 {
              background: url('@/assets/project/number/3.png') no-repeat center;
            }
            .num4 {
              background: url('@/assets/project/number/4.png') no-repeat center;
            }
            .num5 {
              background: url('@/assets/project/number/5.png') no-repeat center;
            }
            .num6 {
              background: url('@/assets/project/number/6.png') no-repeat center;
            }
            .num7 {
              background: url('@/assets/project/number/7.png') no-repeat center;
            }
            .num8 {
              background: url('@/assets/project/number/8.png') no-repeat center;
            }
            .num9 {
              background: url('@/assets/project/number/9.png') no-repeat center;
            }
          }
        }
      }
      .unit {
        display: inline-block;
        font-size: 28px;
      }
    }
  }
}
</style>
