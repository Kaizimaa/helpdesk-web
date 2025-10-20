'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput, numericPattern } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex, Divider, SelectProps } from 'antd';
import { AddTargetCompletionPayload } from '@/modules/domain/helpdesk-domain';
import CustomSelect from '@/components/select';

export default function TargetCompletionAdd({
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
  onSave?: (val: AddTargetCompletionPayload) => void;
}) {
  type FieldType = {
    name?: string;
    value?: number;
    timeInterval?: string;
  };

  const [form] = Form.useForm();

  const [category, setCategory] = useState<any>(null);

  const initialValues = {
    name: '',
    value: '',
    timeInterval: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      title: '',
    });
    setCategory(null);
  }, [form, isModalOpen]);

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
        name="timeInterval"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ width: '100%' }}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          title="Jenis Waktu"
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
      <Form form={form} initialValues={initialValues}>
        <Form.Item<FieldType>
          name="name"
          rules={[needInput]}
          style={{ width: '100%' }}
        >
          <CustomInput
            style={{ marginTop: Spaces.x20 }}
            title="Target"
            placeholder="Target"
          />
        </Form.Item>
        <Form.Item<FieldType>
          name="value"
          rules={[needInput, numericPattern]}
          style={{ width: '100%' }}
        >
          <CustomInput title="Nilai" placeholder="Nilai" />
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
