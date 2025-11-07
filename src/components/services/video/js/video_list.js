var video_list = function () {};
video_list.prototype = {
  target_jquery_obj: null,
  http_url: '',
  http_method: 'Get',
  http_data: {},
  http_ajax: function () {
    var that = this;
    $.ajax({
      url: that.http_url,
      method: that.http_method,
      dataType: 'json',
      data: that.http_data,
      cache: false,
      success: function (obj) {
        if (obj.Code == codeEumu.Success) {
          var list = obj.Content.rows;
          var $dom = $('.video-item').clone();
          var html = $dom.prop('outerHTML'); // 获取outerHTML
          var $target = $('.bind-data-mark');
          $target.empty();
          // 正则表达式获取所有属性
          var reg = /\{\{(.+?)\}\}/g;
          var attr_array = html.match(reg);
          if (attr_array && attr_array.length > 0) {
            for (var j = 0; j < list.length; j++) {
              var model = list[j];
              var temp_html = html;
              // 获取属性所在的dom的html
              for (var i = 0; i < attr_array.length; i++) {
                var item = attr_array[i];
                var attr = item.substring(2, item.length - 2);
                temp_html = temp_html.replace(item, model[attr]);
              }
              var $temp = $(temp_html);
              // 绑定页面跳转事件
              $temp.on('click', function () {
                var name = $(this).attr('data-name');
                var CameraId = $(this).attr('CameraId');
                var Manufacturer = $(this).attr('Manufacturer');
                window.open('detail.html?video=' + name + '&CameraId=' + CameraId + '&Manufacturer=' + Manufacturer);
                return;
              });
              $target.append($temp);
            }
          }
        }
      },
    });
  },
  init: function ({ target_jquery_obj = $('.bind-data-mark'), http_url = '', http_data = {}, http_method = '' }) {
    if (http_url == '') {
      return false;
    }
    this.http_url = http_url;
    if (target_jquery_obj && target_jquery_obj != '') {
      this.target_jquery_obj = target_jquery_obj;
    }
    if (http_data) {
      this.http_data = http_data;
    }
    if (http_method && http_method != '') {
      this.http_method = http_method;
    }
    // ajax获取数据
    this.http_ajax();
  },
  // /从url中获取某个参数的值
  queryString: function (url, params_name) {
    var array = url.replace('?', '?&').split('&');
    var result = '';
    for (var i = 0; i < array.length; i++) {
      if (array[i].indexOf(params_name + '=') == 0) {
        result = array[i].replace(params_name + '=', '');
        break;
      }
    }

    return result;
  },
};

// /接口返回状态码
var codeEumu = {
  Success: 10000, // 执行成功
  Failure: 10002, // 执行失败
  Error: 10003, // 服务器内部错误
  Except: 10004, // 执行异常
  NoLogin: 10005, // 用户未登录
  ParamsError: 10006, // 参数错误
  PasswordIsWeak: 10007, // 弱口令密码
};
