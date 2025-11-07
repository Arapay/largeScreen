<template>
  <div>
    <div class="tr-color" :style="{ backgroundColor: ['rgba(103, 182, 255, 0.2)', ''][(id % 2) - 1] }">
      <div class="item">
        <span class="item_title" :style="{ color: alertTypes[state].bgc }">{{ id }}</span>
        <div class="cicle" :style="{ backgroundColor: alertTypes[state].bgc }">
          <span class="item_label">{{ state }}</span>
        </div>
        <p class="item_point person">{{ preson }}</p>
        <p class="item_point point">{{ point }}</p>
        <p class="item_point data">{{ date }}</p>
        <div :style="{ clear: 'both' }" />
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'ColorTable',
  components: {},
  props: {
    id: {
      type: Number,
      default: 1,
    },
    state: {
      type: String,
      default: '出',
    },
    preson: {
      type: String,
      default: '张晓刚',
    },
    point: {
      type: String,
      default: '一楼保安室',
    },
    date: {
      type: String,
      default: '05-21 12:21:12',
    },
  },
  data() {
    return {
      alertTypes: {
        进: { code: 'entry', bgc: '#28D4AE', col: 'rgba(13, 24, 79, 1)' },
        出: { code: 'out', bgc: '#67B6FF', col: 'rgba(13, 24, 79, 1)' },
      },
    };
  },
};
</script>
<style lang="scss" scoped>
.tr-color {
  width: 100%;
  height: 70px;
  //background: rgba(41, 68, 105, 0.3);
  overflow: hidden;
  cursor: pointer;
  //margin-bottom: 5px;
}
.item {
  margin: 18px 0;
  padding: 5px 20px;
  display: flex;
  justify-content: center;
  .item_img {
    width: 32px;
    height: 32px;
    margin: 0 16px;
    text-align: center;
  }
  .item_title {
    flex-basis: 20px;
    // color: #FFFFFF;
    font-size: 24px;
    float: left;
    margin-right: 30px;
  }
  .item_label {
    color: #0d184f;
    font-size: 24px;
    opacity: 1;
  }
  .item_point {
    flex: 1;
    color: #ffffff;
    float: left;
    font-size: 24px;
    opacity: 1;
    // margin-right: 30px;
    &.data {
      flex-basis: 110px;
    }
  }

  .cicle {
    flex-basis: 52px;
    height: 32px;
    text-align: center;
    float: left;
    // background: #fbff02;
    border-radius: 5px;
    padding: 2px 5px;
    margin-right: 30px;
  }
}
</style>
