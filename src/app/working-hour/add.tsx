'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import Button from 'antd/lib/button';
import { Form, Modal, Flex, Divider, DatePicker, TimePicker } from 'antd';
import { WorkingHoursPayload } from '@/modules/domain/helpdesk-domain';
import dayjs from 'dayjs';

export default function WorkingHoursAdd({
  title,
  isModalOpen,
  isLoading,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  onCancel?: () => void;
  onSave?: (payload: WorkingHoursPayload) => void;
}) {

  const [form] = Form.useForm();
  const format = 'HH:mm';

  const initialValues = {
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
  };

  useEffect(() => {
    form.setFieldsValue(initialValues);
  }, [isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value: WorkingHoursPayload) => {
        const payload: WorkingHoursPayload = {
          ...value,
          startDate: value.startDate ? dayjs(value.startDate).format('YYYY-MM-DD') : '',
          endDate: value.endDate ? dayjs(value.endDate).format('YYYY-MM-DD') : '',
          startTime: value.startTime ? dayjs(value.startTime).format('HH:mm') : '',
          endTime: value.endTime ? dayjs(value.endTime).format('HH:mm') : '',
        };
        onSave && onSave(payload);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }

  function renderStartDate() {
    return (
      <Form.Item<WorkingHoursPayload>
        name="startDate"
        label="Tanggal Mulai"
        rules={[needInput]}
        style={{ marginTop: Spaces.x20, width: '100%' }}
      >
        <DatePicker
          title='Tanggal Mulai'
          style={{ width: '100%' }}
        />
      </Form.Item>
    );
  }

  function renderStartTime() {
    return (
      <Form.Item<WorkingHoursPayload>
        name="startTime"
        rules={[needInput]}
        label="Waktu Mulai"
        style={{ marginTop: Spaces.x20, width: '100%' }}
      >
        <TimePicker format={format} style={{ width: '100%' }} />
      </Form.Item>
    );
  }

  function renderEndDate() {
    return (
      <Form.Item<WorkingHoursPayload>
        name="endDate"
        label="Tanggal Akhir"
        style={{ marginTop: Spaces.x20, width: '100%' }}
      >
        <DatePicker
          title='Tanggal Akhir'
          style={{ width: '100%' }}
        />
      </Form.Item>
    );
  }
  function renderEndTime() {

    return (
      <Form.Item<WorkingHoursPayload>
        name="endTime"
        rules={[needInput]}
        label="Waktu Akhir"
        style={{ marginTop: Spaces.x20, width: '100%' }}
      >
        <TimePicker format={format} style={{ width: '100%' }} />
      </Form.Item>
    );
  }

  return (
    <Modal
      width={600}
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose={true}
      closeIcon={<CloseOutlined onClick={() => onCancel && onCancel()} />}
    >
      <Form form={form} initialValues={initialValues} layout='vertical'>
        <Flex style={{ width: '100%' }} justify="space-between">
          {renderStartDate()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderStartTime()}
        </Flex>
        <Flex style={{ width: '100%' }} justify="space-between">
          {renderEndDate()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderEndTime()}
        </Flex>
      </Form>
      <Flex justify="space-between" style={{ marginTop: Spaces.x32 }}>
        <Button size="large" block type="default" onClick={onCancel}>
          Batalkan
        </Button>
        <div style={{ width: Spaces.x16 }} />
        <Button
          block
          size="large"
          type="primary"
          loading={isLoading}
          onClick={validateDatas}
        >
          Simpan
        </Button>
      </Flex>
    </Modal>
  );
}
