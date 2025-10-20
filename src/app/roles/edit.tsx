'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import { Form, Modal, Flex, Input, Button } from 'antd';

export default function RolesEdit({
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
    name: string;
  };

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      name: values?.name,
    });
  }, [form, values?.name, isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value.name);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }

  return (
    <Modal
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose={true}
      closeIcon={<CloseOutlined onClick={() => onCancel && onCancel()} />}
    >
      <Form form={form}>
        <Form.Item<FieldType> name="name" rules={[needInput]}>
          <Input size="large" placeholder="Nama Role" />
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
