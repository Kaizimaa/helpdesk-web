'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex, Divider, SelectProps } from 'antd';
import { Branchs, BranchsPayload } from '@/modules/domain/helpdesk-domain';
import CustomSelect from '@/components/select';

export default function BranchsAdd({
  title,
  isModalOpen,
  isLoading,
  options,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  options?: any;
  onCancel?: () => void;
  onSave?: (payload: BranchsPayload) => void;
}) {
  type FieldType = {
    name: string;
    regionId: string;
  };

  const [form] = Form.useForm();

  const initialValues = {
    name: '',
    regionId: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      name: '',
      regionId: '',
    });
  }, [isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value: BranchsPayload) => {
        onSave && onSave(value);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }

  function renderTitle() {
    return (
      <Form.Item<FieldType>
        name="name"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomInput
          style={{ marginTop: Spaces.x20 }}
          title="Cabang"
          placeholder="Nama Cabang"
        />
      </Form.Item>
    );
  }

  function renderCategories() {

    return (
      <Form.Item<FieldType>
        name="regionId"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          title="Pilih Area"
          placeholder="Pilih Area"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={options}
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
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderCategories()}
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
