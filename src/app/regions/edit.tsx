'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import { Form, Modal, Flex, Input, Button, Radio } from 'antd';
import CustomInput from '@/components/input';
import { RegionsPayload } from '@/modules/domain/helpdesk-domain';

export default function RegionsEdit({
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
  onSave?: (payload: RegionsPayload) => void;
}) {
  type FieldType = {
    name: string;
    isActived: boolean;
  };

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({ ...values, isActived: values?.actived });
  }, [isModalOpen]);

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
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose
      onCancel={onCancel}
    >
      <Form form={form} initialValues={values} layout='vertical' style={{ marginTop: Spaces.x24 }}>
        <Form.Item<FieldType>
          name="name"
          rules={[needInput]}
          label="Nama"
        >
          <Input />
        </Form.Item>
        <Form.Item<FieldType>
          name="isActived"
          rules={[needInput]}
          label="Status"
        >
          <Radio.Group
            options={[
              { value: true, label: 'Aktif' },
              { value: false, label: 'Tidak Aktif' },
            ]}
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
