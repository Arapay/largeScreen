<script>
import iconCar from '@/assets/project/icon_21.png';
import iconBus from '@/assets/project/icon_22.png';
import iconTruck from '@/assets/project/icon_23.png';
import ModuleBox from '@/components/libs/ModuleBox.vue';
import PersonInfo from '@/components/services/PersonInfo.vue';

export default {
  name: 'PersonStructure',
  components: { ModuleBox, PersonInfo },
  props: {},
  data() {
    return {
      iconCar,
      iconBus,
      iconTruck,
      parkingInfoLib: {
        car: {
          percentage: 50,
          img: iconCar,
          desc: '员工',
          progressColor: '#67B6FF',
          num: 12123,
        },
        bus: {
          percentage: 80,
          img: iconBus,
          desc: '安保人员',
          progressColor: '#21DB9C',
          num: 2123,
        },
        truck: {
          percentage: 70,
          img: iconTruck,
          desc: '访客',
          progressColor: '#1DCFDF',
          num: 20123,
        },
      },
    };
  },
  mounted() {},
  methods: {},
};
</script>
<template>
  <ModuleBox title="人员结构" width="100%" height="560px">
    <div class="person-container">
      <div class="person-info-wrap">
        <PersonInfo
          v-for="(item, index) in parkingInfoLib"
          :key="index"
          :percentage="item.percentage"
          :progress-color="item.progressColor"
          :person-type="item.desc"
          :person-num="item.num"
        >
          <template #icon-wrap>
            <img :src="item.img" />
          </template>
        </PersonInfo>
      </div>
    </div>
  </ModuleBox>
</template>
<style lang="scss" scoped>
.person-container {
  pointer-events: auto;
  display: flex;
  margin-top: 36px;
  margin-bottom: 46px;
}

.person-info-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 403.4px;
}
</style>
