'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex } from 'antd';
import { Roles } from '@/modules/domain/helpdesk-domain';

export default function RolesAdd({
  title,
  isModalOpen,
  isLoading,
  categories,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  categories?: Roles[];
  onCancel?: () => void;
  onSave?: (title: string, text: string, category: string) => void;
}) {
  type FieldType = {
    title: string;
    text: string;
  };

  const [form] = Form.useForm();

  const [text, setText] = useState('');
  const [category, setCategory] = useState<any>(null);

  const initialValues = {
    title: '',
    text: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      title: '',
      text: '',
    });
    setText('');
    setCategory(null);
  }, [form, isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        if (category?.toString().toLowerCase().includes('dinas')) {
          onSave && onSave(value.title, `Perjalanan Dinas `, category);
        } else {
          onSave && onSave(value.title, text, category);
        }
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }

  function renderTitle() {
    return (
      <Form.Item<FieldType>
        name="title"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomInput
          style={{ marginTop: Spaces.x20 }}
          title="Role"
          placeholder="Nama Role"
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
      <Form form={form} initialValues={initialValues}>
        <Flex style={{ width: '100%' }} justify="space-between">
          {renderTitle()}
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
