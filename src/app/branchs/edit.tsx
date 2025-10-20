'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import {
  Form,
  Modal,
  Flex,
  Input,
  Button,
  SelectProps,
  Divider,
  Select,
  Radio,
} from 'antd';
import { Branchs, BranchsPayload } from '@/modules/domain/helpdesk-domain';

export default function BranchsEdit({
  isModalOpen,
  title,
  isLoading,
  values,
  options,
  onCancel,
  onSave,
}: {
  isModalOpen: boolean;
  title: string;
  values: Branchs;
  options?: SelectProps['options'];
  isLoading?: boolean;
  onCancel?: () => void;
  onSave?: (config: BranchsPayload) => void;
}) {
  type FieldType = {
    name: string;
    regionId: number;
    isActived: boolean;
  };

  const [form] = Form.useForm();
  const [category, setCategory] = useState<any>(null);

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
  function renderCategories() {
    return (
      <Form.Item<FieldType>
        name="regionId"
        rules={[needInput]}
        style={{ width: '100%' }}
        label="Area"
      >
        <Select
          style={{ width: '100%' }}
          title="Pilih Area"
          size="large"
          placeholder="Pilih Area"
          defaultValue={category}
          options={options}
          onChange={() => {
            setCategory(values?.id);
          }}
        />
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
      <Form form={form} labelCol={{ span: 24 }} layout='vertical' style={{ marginTop: Spaces.x24 }}>
        <Form.Item<FieldType>
          name="name"
          rules={[needInput]}
          style={{ width: '100%' }}
          label="Cabang"
        >
          <Input
            size="large"
            placeholder="Nama Cabang"
            style={{ width: '100%' }}
          />
        </Form.Item>
        {renderCategories()}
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
