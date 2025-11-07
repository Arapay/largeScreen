<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';
import AirBlock from '@/components/services/AirBlock.vue';
export default {
  name: 'FireEquipment',
  components: { ModuleBox, AirBlock },

  data() {
    return {
      count: '3520',
      pieData: {
        total: 200,
        dataList: [
          { value: 36, name: '喷淋泵' },
          { value: 20, name: '消防泵' },
          { value: 16, name: '应急照明' },
          { value: 10, name: '烟感' },
          { value: 8, name: '排风机' },
          { value: 10, name: '防火卷帘' },
        ],
        dataName: [
          {
            name: '喷淋泵',
          },
          {
            name: '消防泵',
          },
          {
            name: '应急照明',
          },
          {
            name: '烟感',
          },
          {
            name: '排风机',
          },
          {
            name: '防火卷帘',
          },
        ],
        color: ['#00DEFF', '#006FFF', '#1CFBA9', '#FFE406', '#6E5BFF', '#FF7744'],
      },
      config: {
        one: {
          title: '喷淋泵',
          imgName: 'icon_28',
          bgStyle: {
            border: '2px solid #6EAAFC',
          },
          dataStyle: {
            background: 'rgba(110, 170, 252, 0.2)',
          },
        },
        two: {
          title: '消防泵',
          imgName: 'icon_29',
          bgStyle: {
            border: '2px solid #6EAAFC',
          },
          dataStyle: {
            background: 'rgba(110, 170, 252, 0.2)',
          },
        },
        three: {
          title: '应急照明',
          imgName: 'icon_30',
          bgStyle: {
            border: '2px solid #6EAAFC',
          },
          dataStyle: {
            background: 'rgba(110, 170, 252, 0.2)',
          },
        },
        four: {
          title: '烟感',
          imgName: 'icon_31',
          bgStyle: {
            border: '2px solid #6EAAFC',
          },
          dataStyle: {
            background: 'rgba(110, 170, 252, 0.2)',
          },
        },
        five: {
          title: '排风机',
          imgName: 'icon_32',
          bgStyle: {
            border: '2px solid #6EAAFC',
          },
          dataStyle: {
            background: 'rgba(110, 170, 252, 0.2)',
          },
        },
        six: {
          title: '防火窗帘',
          imgName: 'icon_33',
          bgStyle: {
            border: '2px solid #6EAAFC',
          },
          dataStyle: {
            background: 'rgba(110, 170, 252, 0.2)',
          },
        },
      },
    };
  },
};
</script>
<template>
  <ModuleBox title="消防设备统计" width="100%" height="700px">
    <div>
      <ul class="car-info">
        <li><span>设备总数</span>{{ count }}</li>
      </ul>
    </div>
    <div class="parking-info-wrap">
      <div class="table-eq">
        <Air-block
          :title="config.one.title"
          :img-name="config.one.imgName"
          :bg-style="config.one.bgStyle"
          :data-style="config.one.dataStyle"
          data="25"
        />
        <Air-block
          :title="config.two.title"
          :img-name="config.two.imgName"
          :bg-style="config.two.bgStyle"
          :data-style="config.two.dataStyle"
          data="25"
        />
        <Air-block
          :title="config.three.title"
          :img-name="config.three.imgName"
          :bg-style="config.three.bgStyle"
          :data-style="config.three.dataStyle"
          data="25"
        />
      </div>
      <div class="table-eq">
        <Air-block
          :title="config.four.title"
          :img-name="config.four.imgName"
          :bg-style="config.four.bgStyle"
          :data-style="config.four.dataStyle"
          data="25"
        />
        <Air-block
          :title="config.five.title"
          :img-name="config.five.imgName"
          :bg-style="config.five.bgStyle"
          :data-style="config.five.dataStyle"
          data="25"
        />
        <Air-block
          :title="config.six.title"
          :img-name="config.six.imgName"
          :bg-style="config.six.bgStyle"
          :data-style="config.six.dataStyle"
          data="25"
        />
      </div>
    </div>
  </ModuleBox>
</template>

<style lang="scss" scoped>
.car-info {
  height: 76px;
  width: 100%;
  background: rgba(14, 72, 140, 0.2);
  display: flex;
  justify-content: center;
  //align-items: center;
  padding: 10px 32px;
  margin-top: 24px;
  margin-bottom: 24px;
  li {
    font-size: 36px;
    display: flex;
    //justify-content: center;
    align-items: center;
    color: #6eaafc;
    background-image: url('@/assets/project/icon_34.JPG');
    background-repeat: no-repeat;
    background-size: 32px 48px;
    padding-left: 45px;
    font-weight: 400;
    span {
      font-size: 28px;
      color: #fff;
      margin-left: 19px;
      margin-right: 35px;
    }
  }
}
.left {
  pointer-events: initial;
}
.parking-container {
  display: flex;
}
.char-pie-wrap {
  width: 100%;
}
.parking-info-wrap {
  //flex: 1;
  //margin-left: 40px;
  margin-bottom: 22px;
}
.table-eq {
  display: flex;
  justify-content: space-between;
}
</style>
