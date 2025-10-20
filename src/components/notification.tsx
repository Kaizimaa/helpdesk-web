'use client';
import { Modal, notification } from 'antd';

function openNotification(val: string) {
  notification.success({
    duration: 5,
    message: `Sukses`,
    description: val,
    placement: 'bottomRight',
  });
}
export { openNotification };
