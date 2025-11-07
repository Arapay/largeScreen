$().ready(function () {
  var ptzControlCode = {
    PTZ_CMD_LIGHT_PWRON: 2 /* ��ͨ�ƹ��*/,
    PTZ_CMD_WIPER_PWRON: 3 /* ��ͨ��ˢ��*/,
    PTZ_CMD_FAN_PWRON: 4 /* ��ͨ���ȿ�*/,
    PTZ_CMD_HEATER_PWRON: 5 /* ��ͨ��������*/,
    PTZ_CMD_AUX_PWRON: 6 /* ��ͨ�����豸��*/,
    PTZ_CMD_ZOOM_IN: 11 /* �����Ա䱶�ʱ��) */,
    PTZ_CMD_ZOOM_OUT: 12 /* �����С(���ʱ�С) */,
    PTZ_CMD_FOCUS_IN: 13 /* ����ǰ�� */,
    PTZ_CMD_FOCUS_OUT: 14 /* ������ */,
    PTZ_CMD_IRIS_ENLARGE: 15 /* ��Ȧ���� */,
    PTZ_CMD_IRIS_SHRINK: 16 /* ��Ȧ��С */,
    PTZ_CMD_TILT_UP: 21 /* ��̨���� */,
    PTZ_CMD_TILT_DOWN: 22 /* ��̨���� */,
    PTZ_CMD_PAN_LEFT: 23 /* ��̨��ת */,
    PTZ_CMD_PAN_RIGHT: 24 /* ��̨��ת */,
    PTZ_CMD_PAN_AUTO: 29 /* ��̨��SS ���ٶ������Զ�ɨ�� */,
    PTZ_CMD_SET_PRESET: 8 /* ����Ԥ��*/,
    PTZ_CMD_CLE_PRESET: 9 /* ���Ԥ��*/,
    PTZ_CMD_GOTO_PRESET: 39 /* ת��Ԥ��*/,
    PTZ_CMD_LEFTUP: 25 /* ����*/,
    PTZ_CMD_RIGHTUP: 26 /* ����*/,
    PTZ_CMD_LEFTDOWN: 27 /* ����*/,
    PTZ_CMD_RIGHTDOWN: 28 /* ����*/,
    PTZ_CMD_3D: 1010 /* 3D��λ*/,
    PTZ_CMD_FOG_THROUGH: 1200 /* ͸��*/,
    PTZ_CMD_WDR: 1201 /* ����̬*/,
    PTZ_CMD_HSBLC: 1202 /* ǿ������*/,
    PTZ_CMD_LASER: 1204 /* ��������*/,
  };

  var start = 1;
  var stop = 0;

  var isAuto = false;

  // ����
  $('#ctrlLeftUp')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_LEFTUP, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_LEFTUP, speed, stop);
    });

  // ����
  $('#ctrlUp')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_TILT_UP, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_TILT_UP, speed, stop);
    });

  // ����
  $('#ctrlRightUp')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_RIGHTUP, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_RIGHTUP, speed, stop);
    });

  // ��ת
  $('#ctrlLeft')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_PAN_LEFT, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_PAN_LEFT, speed, stop);
    });

  // �Զ�
  $('#ctrlAuto').on('click', function (e) {
    var speed = $('#speed').prop('value');
    var startParam = isAuto ? 0 : 1;

    ptzControl(ptzControlCode.PTZ_CMD_PAN_AUTO, speed, startParam);
  });

  // ��ת
  $('#ctrlRight')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_PAN_RIGHT, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_PAN_RIGHT, speed, stop);
    });

  // ����
  $('#ctrlLeftDown')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_LEFTDOWN, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_LEFTDOWN, speed, stop);
    });

  // ����
  $('#ctrlDown')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_TILT_DOWN, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_TILT_DOWN, speed, stop);
    });

  // ����
  $('#ctrlRightDown')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_RIGHTDOWN, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_RIGHTDOWN, speed, stop);
    });

  // �䱶��
  $('#ctrlZoomOut')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_ZOOM_IN, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_ZOOM_IN, speed, stop);
    });

  // �䱶С
  $('#ctrlZoomIn')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_ZOOM_OUT, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_ZOOM_OUT, speed, stop);
    });

  // �۽�Զ
  $('#ctrlFocusOut')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_FOCUS_OUT, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_FOCUS_OUT, speed, stop);
    });

  // �۽���
  $('#ctrlFocusIn')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_FOCUS_IN, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_FOCUS_IN, speed, stop);
    });

  // ��Ȧ��
  $('#ctrlIrisOut')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_IRIS_ENLARGE, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_IRIS_ENLARGE, speed, stop);
    });

  // ��ȦС
  $('#ctrlIrisIn')
    .on('mousedown', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_IRIS_SHRINK, speed, start);
    })
    .on('mouseup', function (e) {
      var speed = $('#speed').prop('value');

      ptzControl(ptzControlCode.PTZ_CMD_IRIS_SHRINK, speed, stop);
    });

  // ����Ԥ��λ
  $('#ctrlSet').on('click', function (e) {
    var presetPosition = $('#presetPosition').prop('value');

    ptzControl(ptzControlCode.PTZ_CMD_SET_PRESET, presetPosition, start);
  });

  // ����Ԥ��λ
  $('#ctrlCall').on('click', function (e) {
    var presetPosition = $('#presetPosition').prop('value');

    ptzControl(ptzControlCode.PTZ_CMD_GOTO_PRESET, presetPosition, start);
  });

  // �����ƹ�
  $('#btnStartLight').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_AUX_PWRON, param, stop);
  });

  // �رյƹ�
  $('#btnStopLight').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_AUX_PWRON, param, start);
  });

  // ������Դ
  $('#btnStartPower').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_LIGHT_PWRON, param, stop);
  });

  // �رյ�Դ
  $('#btnStopPower').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_LIGHT_PWRON, param, start);
  });

  // ������ˢ
  $('#btnStartBrush').on('click', function (e) {
    var speed = $('#speed').prop('value');

    ptzControl(ptzControlCode.PTZ_CMD_WIPER_PWRON, speed, start);
  });

  // �ر���ˢ
  $('#btnStopBrush').on('click', function (e) {
    var speed = $('#speed').prop('value');

    ptzControl(ptzControlCode.PTZ_CMD_WIPER_PWRON, speed, stop);
  });

  // ����͸��
  $('#btnStartFogThrough').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_FOG_THROUGH, param, stop);
  });

  // �ر�͸��
  $('#btnStopFogThrough').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_FOG_THROUGH, param, start);
  });

  // ��������̬
  $('#btnStartWDR').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_WDR, param, start);
  });

  // �رտ���̬
  $('#btnStopWDR').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_WDR, param, stop);
  });

  // ����ǿ������
  $('#btnStartHSBLC').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_HSBLC, param, start);
  });

  // �ر�ǿ������
  $('#btnStopHSBLC').on('click', function (e) {
    var param = 0;

    ptzControl(ptzControlCode.PTZ_CMD_HSBLC, param, stop);
  });

  /**
   * ִ����̨����
   * @param {Number} command
   * @param {Number} param
   * @param {Number} start
   */
  function ptzControl(command, param, start) {
    var url = 'http://10.30.30.210:7000/Easy7/rest/ptzControl';
    var cameraId = $('#cameraId').prop('value');

    $.ajax({
      url: url,
      type: 'POST',
      data: {
        cameraId: cameraId,
        command: command,
        param: param,
        start: start,
      },
      success: function (result, status, xhr) {
        console.info(
          'command--->' + command + ', param--->' + param + ', start--->' + start + ', response result--->' + result,
        );

        if (command == ptzControlCode.PTZ_CMD_PAN_AUTO) {
          isAuto = !isAuto;
        }
      },
      error: function (xhr, status, error) {
        console.error('request failed...');
      },
    });
  }
});
