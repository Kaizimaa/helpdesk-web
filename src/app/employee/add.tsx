'use client';

import { CloseOutlined } from '@ant-design/icons';
import { minCharPattern, needInput, numericPattern } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex, Divider, Input, Select, SelectProps } from 'antd';
import CustomSelect from '@/components/select';
import { AddEmployeePayload } from '@/modules/domain/helpdesk-domain';

export default function EmployeeAdd({
  title,
  isModalOpen,
  isLoading,
  department,
  region,
  branch,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  department?: any;
  region?: any;
  branch?: any;
  onCancel?: () => void;
  onSave?: (value: AddEmployeePayload) => void;
}) {
  type FieldType = {
    name?: string;
    nip: string;
    departmentId?: number;
    branchId?: number;
    regionId?: number;
  };

  const [form] = Form.useForm();

  const [text, setText] = useState('');
  const [category, setCategory] = useState<any>(null);

  const initialValues = {
    title: '',
  };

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
        name="branchId"
        // rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          showSearch
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
          title='Cabang'
          options={branchsOptions}
          placeholder="Pilih Cabang"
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
        name="regionId"
        // rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          showSearch
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
          title='Area'
          options={regionsOptions}
          placeholder="Pilih Area"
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
        name="departmentId"
        // rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x0 }}
          showSearch
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
          title='Departemen'
          options={departmentsOptions}
          placeholder="Pilih Departemen"
        />
      </Form.Item>
    );
  }

  useEffect(() => {
    form.setFieldsValue({
      title: '',
    });
    setText('');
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

  function renderTitle() {
    return (
      <>
        <Flex vertical style={{ width: '100%' }}>
          <Form.Item<FieldType>
            name="nip"
            rules={[minCharPattern, numericPattern, needInput]}
            style={{ width: '100%' }}
          >
            <CustomInput
              style={{ marginTop: Spaces.x20 }}
              title="NIP"
              placeholder="NIP"
            />
          </Form.Item>
          <Flex justify="space-between" style={{ width: '100%' }}>
            <Form.Item<FieldType>
              style={{ width: '100%' }}
              name="name"
            // rules={[needInput]}
            >
              <CustomInput
                title="Nama"
                placeholder="Nama"
              />
            </Form.Item>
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
        </Flex>
      </>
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
      <Form form={form} initialValues={initialValues} labelCol={{ span: 24 }}>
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
