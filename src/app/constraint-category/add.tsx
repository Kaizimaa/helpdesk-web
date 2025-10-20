'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex, Divider, SelectProps } from 'antd';
import CustomSelect from '@/components/select';
import UseGetDepartmentsList from '@/modules/usecases/departments/use-get-department-list';
import UseGetTargetCompletionList from '@/modules/usecases/target-completion/use-get-target-completion-list';

export default function ConstraintCategoryAdd({
  title,
  isModalOpen,
  departments,
  target,
  isLoading,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  departments?: any;
  target?: any;
  onCancel?: () => void;
  onSave?: (value: any) => void;
}) {
  type FieldType = {
    name: string;
    target: number;
    department: number;
    priority: string;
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
  const initialValues = {
    name: '',
    target: '',
    department: '',
    priority: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      name: '',
      target: '',
      department: '',
      priority: '',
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
  function renderDepartments() {
    const departmentsOptions: SelectProps['options'] = [];
    departments?.map((value: any) => {
      departmentsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="department"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20 }}
          title="Departemen"
          options={departmentsOptions}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          placeholder="Pilih Departemen"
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
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20 }}
          title="Priority"
          options={priorityOptions}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          placeholder="Pilih Priority"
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
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20 }}
          title="Waktu"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={targetOptions}
          placeholder="Pilih Waktu"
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
            title="Kateregory Kendala"
            placeholder="Nama Kateregory Kendala"
          />
        </Form.Item>
        <Flex style={{ width: '100%' }} justify="space-between">
          {renderDepartments()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
            }}
          />
          {renderTarget()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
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
