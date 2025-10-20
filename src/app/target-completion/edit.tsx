'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput, numericPattern } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import { Form, Modal, Flex, Input, Button, Select } from 'antd';

export default function TargetCompletionEdit({
  isModalOpen,
  title,
  isLoading,
  values,
  onCancel,
  onSave,
}: {
  isModalOpen: boolean;
  title: string;
  values: any;
  isLoading?: boolean;
  onCancel?: () => void;
  onSave?: (config: string) => void;
}) {
  type FieldType = {
    name?: string;
    value?: number;
    time?: string;
  };

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      name: values?.name,
      value: values?.value,
      time: values?.time,
    });
  }, [isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }
  const categories = [
    {
      name: 'MINUTES',
    },
    {
      name: 'HOURS',
    },
    {
      name: 'DAYS',
    },
  ];

  function renderCategories() {
    const categoryOptions = categories.map((category) => ({
      label: category.name,
      value: category.name,
    }));

    return (
      <Form.Item
        name="time"
        rules={[needInput]}
        style={{ width: '100%' }}
        label="Jenis Waktu"
      >
        <Select
          style={{ width: '100%' }}
          size="large"
          placeholder="Pilih Jenis Waktu"
          options={categoryOptions}
        />
      </Form.Item>
    );
  }

  return (
    <Modal
      width={1200}
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose={true}
      closeIcon={<CloseOutlined onClick={() => onCancel && onCancel()} />}
    >
      <Form form={form} wrapperCol={{ span: 24 }} layout="vertical">
        <Form.Item<FieldType>
          name="name"
          label="Nama Target"
          rules={[needInput]}
          style={{ width: '100%' }}
        >
          <Input
            size="large"
            placeholder="Nama Cabang"
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item<FieldType>
          name="value"
          label="Nilai Target"
          rules={[needInput, numericPattern]}
          style={{ width: '100%' }}
        >
          <Input
            size="large"
            placeholder="Nama Cabang"
            style={{ width: '100%' }}
          />
        </Form.Item>
        {renderCategories()}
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
