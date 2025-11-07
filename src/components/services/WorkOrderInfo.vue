<script>
import ModuleBox from '@/components/libs/ModuleBox.vue';

export default {
  name: 'WorkOrderInfo',
  data() {
    return {
      status_show: 1,
      workOrder: [
        {
          status: '已处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '已处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '已处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '已处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '处理中',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '处理中',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '未处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '未处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '未处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '未处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
        {
          status: '未处理',
          warnName: 'NR20200325110015',
          warnContent: '资产报修',
          warnTime: '2022-12-03 09:15',
          person: '张三',
        },
      ],
    };
  },
};
</script>
<template>
  <div>
    <div v-if="status_show == 1" class="outer-container">
      <div v-for="i in workOrder" :key="i" class="info" style="overflow: auto">
        <div v-if="i.status == '已处理'" class="info-box">
          <p>
            {{ i.warnName }}——
            <span>{{ i.warnContent }}</span>
            <span :class="{ doing: i.status == '处理中', error: i.status == '未处理' }">{{ i.status }}</span>
          </p>
          <p style="opacity: 0.45">{{ i.person }}&nbsp;{{ i.warnTime }}</p>
        </div>
      </div>
    </div>
    <div v-else-if="status_show == 2" class="outer-container">
      <div v-for="a in workOrder" :key="a" class="info" style="overflow: auto">
        <div v-if="a.status == '处理中'" class="info-box">
          <p>
            {{ a.warnName }}——
            <span>{{ a.warnContent }}</span>
            <span :class="{ doing: a.status == '处理中', error: a.status == '未处理' }">{{ a.status }}</span>
          </p>
          <p style="opacity: 0.45">{{ a.person }}&nbsp;{{ a.warnTime }}</p>
        </div>
      </div>
    </div>
    <div v-else-if="status_show == 3" class="outer-container">
      <div v-for="b in workOrder" :key="b" class="info" style="overflow: auto">
        <div v-if="b.status == '未处理'" class="info-box">
          <p>
            {{ b.warnName }}——
            <span>{{ b.warnContent }}</span>
            <span :class="{ doing: b.status == '处理中', error: b.status == '未处理' }">{{ b.status }}</span>
          </p>
          <p style="opacity: 0.45">{{ b.person }}&nbsp;{{ b.warnTime }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.info {
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  // margin: 0 34px 10px;
  .info-box {
    width: 100%;
    height: 135px;
    margin: 0 5px;
    background: rgba(26, 84, 155, 0.2);
    color: rgba(255, 255, 255, 0.85);
    padding: 27px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
  }
  p {
    width: 100%;
    height: 32px;
    margin-bottom: 18px;
    font-size: 24px;
    display: table-cell;
    vertical-align: middle;

    &:nth-child(1) {
      font-size: 28px;
      color: #fff;
      font-weight: 400;

      span {
        font-size: 28px;
        color: #6eaafc;
        display: inline-block;
        &:nth-child(2) {
          margin-left: 30px;
          text-align: right;
          margin-right: 10px;
          font-size: 28px;
          color: #fff;
          float: right;
          &::before {
            content: '';
            display: inline-block;
            width: 14px;
            height: 14px;
            margin-right: 10px;
            border-radius: 50%; /* 将正方形设置为圆形 */
            background-color: #28d4ae;
          }
          &.error {
            &::before {
              content: '';
              border-radius: 50%; /* 将正方形设置为圆形 */
              background-color: #d42828;
            }
          }
          &.doing {
            &::before {
              content: '';
              border-radius: 50%; /* 将正方形设置为圆形 */
              background-color: #d4ae29;
            }
          }
        }
        &:nth-child(3) {
          flex-basis: 20%;
          text-align: right;
          margin-right: 10px;
          font-size: 28px;
          color: #fff;
          margin-left: 5px;
        }
      }
    }
  }
}
.info::-webkit-scrollbar {
  width: 0px;
}
</style>
