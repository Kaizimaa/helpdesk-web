'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import {
  Form,
  Modal,
  Flex,
  Input,
  Button,
  Select,
  Divider,
  SelectProps,
} from 'antd';

export default function ConstraintCategoryEdit({
  isModalOpen,
  title,
  isLoading,
  target,
  values,
  department,
  onCancel,
  onSave,
}: {
  isModalOpen: boolean;
  title: string;
  values: any;
  target?: any;
  department?: any;
  isLoading?: boolean;
  onCancel?: () => void;
  onSave?: (config: string) => void;
}) {
  type FieldType = {
    name: string;
    department: number;
    priority: string;
    target: number;
  };

  const [form] = Form.useForm();
  const dataPrioirity = [
    {
      name: 'HIGH',
      id: 'HIGH',
    },
    {
      name: 'MEDIUM',
      id: 'MEDIUM',
    },
    {
      name: 'LOW',
      id: 'LOW',
    },
  ];

  useEffect(() => {
    form.setFieldsValue({
      name: values?.name,
      department: values?.departmentId,
      priority: values?.priority,
      target: values?.targetId,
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
  function renderDepartments() {
    const departmentsOptions: SelectProps['options'] = [];
    department?.map((value: any) => {
      departmentsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="department"
        label="Departemen"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <Select
          size="large"
          options={departmentsOptions}
          placeholder="Pilih Departemen"
        />
      </Form.Item>
    );
  }
  function renderTarget() {
    const targetOptions: SelectProps['options'] = [];
    target?.map((value: any) => {
      targetOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="target"
        label="Waktu"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <Select
          size="large"
          options={targetOptions}
          placeholder="Pilih Waktu"
        />
      </Form.Item>
    );
  }
  function renderPriority() {
    const priorityOptions: SelectProps['options'] = [];
    dataPrioirity?.map((value: any) => {
      priorityOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="priority"
        rules={[needInput]}
        style={{ width: '100%' }}
        label="Status"
      >
        <Select
          size="large"
          options={priorityOptions}
          placeholder="Pilih Status"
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
      <Form form={form} labelCol={{ span: 24 }}>
        <Form.Item<FieldType>
          name="name"
          rules={[needInput]}
          style={{ width: '100%' }}
          label="Kategori Kendala"
        >
          <Input size="large" placeholder="Nama Departemen" />
        </Form.Item>
        <Flex style={{ width: '100%' }} justify="space-between">
          {renderDepartments()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderTarget()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderPriority()}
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
