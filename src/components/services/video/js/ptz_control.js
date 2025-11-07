var ptz_control = function () {};
ptz_control.prototype = {
  start: 1,
  stop: 0,
  isAuto: false,
  speed: 1, // 移动速度
  CameraId: '',
  Manufacturer: '',
  presetPosition: 1, // 预订重置位置
  ibms_ptz_control_api: 'http://10.204.20.144:8088/WebRtcDB/WebRtc/RtcCameraControl', // 物联网平台上云台控制的api接口地址
  ptzControlCode: {
    PTZ_CMD_ZOOM_IN: 5 /* 焦距变大(倍率变大) */,
    PTZ_CMD_ZOOM_OUT: 6 /* 焦距变小(倍率变小) */,
    PTZ_CMD_TILT_UP: 1 /* 云台向上 */,
    PTZ_CMD_TILT_DOWN: 2 /* 云台向下 */,
    PTZ_CMD_PAN_LEFT: 3 /* 云台左转 */,
    PTZ_CMD_PAN_RIGHT: 4 /* 云台右转 */,
  },
  // 控制方法
  ptzControl: function (command, param, start, cameraId, manufacturer) {
    var that = this;

    $.ajax({
      url: that.ibms_ptz_control_api,
      type: 'Get',
      data: {
        cameraId: cameraId,
        manufacturer: manufacturer,
        command: command,
        param: param,
        start: start,
      },
      success: function (result) {
        // if (command == ptzControlCode.PTZ_CMD_PAN_AUTO) {
        //    isAuto = !isAuto;
        // }
        console.log(result);
      },
      error: function (xhr, status, error) {
        console.error('request failed...');
      },
    });
  },
  // 初始化控件
  init: function () {
    var that = this;
    // 向上
    // $('#ctrlUp').on('mousedown', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_TILT_UP, that.speed, that.start)
    // }).on('mouseup', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_TILT_UP, that.speed, that.stop)
    // })
    // // 向下
    // $('#ctrlDown').on('mousedown', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_TILT_DOWN, that.speed, that.start)
    // }).on('mouseup', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_TILT_DOWN, that.speed, that.stop)
    // })
    // // 左转
    // $('#ctrlLeft').on('mousedown', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_PAN_LEFT, that.speed, that.start)
    // }).on('mouseup', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_PAN_LEFT, that.speed, that.stop)
    // })
    // // 右转
    // $('#ctrlRight').on('mousedown', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_PAN_RIGHT, that.speed, that.start)
    // }).on('mouseup', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_PAN_RIGHT, that.speed, that.stop)
    // })

    // // 变倍大
    // $('#ctrlZoomOut').on('mousedown', function (e) {
    //   e.stopPropagation()
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_ZOOM_IN, that.speed, that.start)
    // }).on('mouseup', function (e) {
    //   e.stopPropagation()
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_ZOOM_IN, that.speed, that.stop)
    // })
    // // 变倍小
    // $('#ctrlZoomIn').on('mousedown', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_ZOOM_OUT, that.speed, that.start)
    // }).on('mouseup', function (e) {
    //   that.ptzControl(that.ptzControlCode.PTZ_CMD_ZOOM_OUT, that.speed, that.stop)
    // })
  },
};

function query(CameraId) {
  var reg = new RegExp('[^?&]?' + CameraId + '=[^&]+');
  var arr = location.href.match(reg);
  if (arr !== null) {
    return arr[0].substring(arr[0].search('=') + 1);
  }
  return '';
}
export default ptz_control;
