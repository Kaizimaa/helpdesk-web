'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import Button from 'antd/lib/button';
import { Form, Modal, Flex, DatePicker } from 'antd';

export default function DownloadTickets({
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
  onSave?: (value: string) => void;
}) {
  type FieldType = {
    date: string[];
  };
  const [form] = Form.useForm();

  const initialValues = {
    date: [],
  };

  useEffect(() => {
    form.setFieldsValue({
      date: [],
    });
  }, [form, isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }

  return (
    <Modal
      width={500}
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose={true}
      closeIcon={<CloseOutlined onClick={() => onCancel && onCancel()} />}
    >
      <Form form={form} initialValues={initialValues}>
        <Form.Item<FieldType> name="date" rules={[needInput]}>
          <DatePicker.RangePicker
            size="large"
            style={{ width: '100%' }}
            placeholder={['Rencana Awal', 'Rencana Akhir']}
          />
        </Form.Item>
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
