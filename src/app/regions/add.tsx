'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex } from 'antd';

type FieldType = {
  title: string;
  text: string;
};

export default function RegionsAdd({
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
  onSave?: (title: string) => void;
}) {

  const [form] = Form.useForm();
  const initialValues = {
    title: '',
    text: '',
  };

  const validateDatas = () => {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value.title);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }

  const renderTitle = () => {
    return (
      <Form.Item<FieldType>
        name="title"
        rules={[needInput]}
      >
        <CustomInput
          style={{ marginTop: Spaces.x20 }}
          title="Area"
          placeholder="Nama Area"
        />
      </Form.Item>
    );
  }
  
  useEffect(() => {
    form.setFieldsValue({initialValues});
  }, [form, isModalOpen]);

  return (
    <Modal
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose={true}
      onCancel={onCancel}
    >
      <Form form={form} initialValues={initialValues}>
          {renderTitle()}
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
