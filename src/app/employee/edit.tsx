'use client';

import { CloseOutlined } from '@ant-design/icons';
import {
  minCharPattern,
  needInput,
  numericPattern,
  phonePattern,
} from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import {
  Form,
  Modal,
  Flex,
  Input,
  Button,
  Divider,
  SelectProps,
  Select,
} from 'antd';

export default function EmployeeEdit({
  isModalOpen,
  title,
  department,
  isLoading,
  region,
  branch,
  values,
  onCancel,
  onSave,
}: {
  isModalOpen: boolean;
  title: string;
  department?: any;
  region?: any;
  values: any;
  branch?: any;
  isLoading?: boolean;
  onCancel?: () => void;
  onSave?: (config: string) => void;
}) {
  type FieldType = {
    name: string;
    nip: string;
    phone: number;
    department: number;
    branch: number;
    region: number;
  };

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      nip: values?.nip,
      name: values?.name,
      phone: values?.phone,
      department: values?.departmentId,
      branch: values?.branchId,
      region: values?.regionId,
    });
  }, [form, values?.name, isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }
  function renderBranchs() {
    const branchsOptions: SelectProps['options'] = [];
    branch?.map((value: any) => {
      branchsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="branch"
        label="Cabang"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <Select
          showSearch
          size="large"
          options={branchsOptions}
          placeholder="Pilih Cabang"
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
        />
      </Form.Item>
    );
  }
  function renderRegions() {
    const regionsOptions: SelectProps['options'] = [];
    region?.map((value: any) => {
      regionsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="region"
        label="Area"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <Select
          showSearch
          size="large"
          options={regionsOptions}
          placeholder="Pilih Area"
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
        />
      </Form.Item>
    );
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
          showSearch
          size="large"
          options={departmentsOptions}
          placeholder="Pilih Departemen"
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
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
        <Flex justify="space-between" style={{ width: '100%' }}>
          <Form.Item<FieldType>
            name="nip"
            rules={[needInput, numericPattern, minCharPattern]}
            label="NIP"
            style={{ width: '100%' }}
          >
            <Input size="large" placeholder="NIP" />
          </Form.Item>
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          <Form.Item<FieldType>
            name="phone"
            style={{ width: '100%' }}
            rules={[needInput, numericPattern, phonePattern]}
            label="Telepon"
          >
            <Input size="large" placeholder="Telepon" />
          </Form.Item>
        </Flex>
        <Form.Item<FieldType>
          style={{ width: '100%' }}
          name="name"
          rules={[needInput]}
          label="Nama"
        >
          <Input size="large" placeholder="Nama" />
        </Form.Item>
        <Flex justify="space-between" style={{ width: '100%' }}>
          {renderDepartments()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderRegions()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderBranchs()}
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
