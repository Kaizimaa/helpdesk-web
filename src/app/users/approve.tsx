'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomSelect from '@/components/select';
import { Form, SelectProps, Modal, Flex, Divider } from 'antd';
import {
  Branchs,
  Departments,
  Regions,
  Roles,
} from '@/modules/domain/helpdesk-domain';

export default function UsersApprove({
  title,
  isModalOpen,
  isLoading,
  branchs,
  regions,
  departments,
  roles,
  onCancel,

  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  branchs?: Branchs[];
  regions?: Regions[];
  departments?: Departments[];
  roles?: Roles[];
  onCancel?: () => void;
  onSave?: (val: any) => void;
}) {
  type FieldType = {
    role: number;
    department: number;
    branch: number;
    region: number;
  };

  const [form] = Form.useForm();
  const [isBranchSelected, setIsBranchSelected] = useState(false);
  const [isDepartmentSelected, setIsDepartmentSelected] = useState(false);
  const [isRegionSelected, setIsRegionSelected] = useState(false);

  const initialValues = {
    role: '',
    department: '',
    branch: '',
    region: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      role: '',
      department: '',
      branch: '',
      region: '',
    });
    setIsBranchSelected(false);
    setIsDepartmentSelected(false);
    setIsRegionSelected(false);
  }, [form, isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }
  function renderRoles() {
    const rolesOptions: SelectProps['options'] = [];

    roles?.map((value) => {
      rolesOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType>
        name="role"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          title="Pilih Role"
          placeholder="Pilih Role"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={rolesOptions}
          onChange={(value) => {
            if (value === 1) {
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
              setIsRegionSelected(false);
              form.resetFields(['department', 'branch', 'region']);
            } else if (value === 2) {
              setIsBranchSelected(false);
              setIsDepartmentSelected(true);
              setIsRegionSelected(false);
              form.resetFields(['branch', 'region']);
            } else if (value === 3) {
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
              setIsRegionSelected(true);
              form.resetFields(['branch', 'department']);
            } else if (value === 4) {
              setIsBranchSelected(true);
              setIsDepartmentSelected(false);
              setIsRegionSelected(false);
              form.resetFields(['department', 'region']);
            } else {
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
              setIsRegionSelected(false);
            }
          }}
        />
      </Form.Item>
    );
  }

  function renderDepartments() {
    const departmentsOptions: SelectProps['options'] = [];

    departments?.map((value) => {
      departmentsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType> name="department" style={{ width: '100%' }}>
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          title="Pilih Departemen"
          placeholder="Pilih Departemen"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={departmentsOptions}
          onChange={(value) => {
            if (value) {
              setIsDepartmentSelected(true);
              setIsBranchSelected(false);
              setIsRegionSelected(false);
            } else {
              setIsDepartmentSelected(false);
            }
          }}
          disabled={
            isBranchSelected ||
            isRegionSelected ||
            form.getFieldValue('role') === 1 ||
            form.getFieldValue('role') === 3 ||
            form.getFieldValue('role') === 6
          }
        />
      </Form.Item>
    );
  }

  function renderRegions() {
    const regionsOptions: SelectProps['options'] = [];

    regions?.map((value) => {
      regionsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType> name="region" style={{ width: '100%' }}>
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          title="Pilih Area"
          placeholder="Pilih Area"
          options={regionsOptions}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          onChange={(value) => {
            if (value) {
              setIsRegionSelected(true);
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            } else {
              setIsRegionSelected(false);
            }
          }}
          disabled={
            isBranchSelected ||
            isDepartmentSelected ||
            form.getFieldValue('role') === 1 ||
            form.getFieldValue('role') === 2 ||
            form.getFieldValue('role') === 6
          }
        />
      </Form.Item>
    );
  }

  function renderBranchs() {
    const branchsOptions: SelectProps['options'] = [];

    branchs?.map((value) => {
      branchsOptions.push({
        label: value.name,
        value: value.id,
      });
    });

    return (
      <Form.Item<FieldType> name="branch" style={{ width: '100%' }}>
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          title="Pilih Cabang"
          placeholder="Pilih Cabang"
          options={branchsOptions}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          onChange={(value) => {
            if (value) {
              setIsBranchSelected(true);
              setIsRegionSelected(false);
              setIsDepartmentSelected(false);
            } else {
              setIsBranchSelected(false);
            }
          }}
          disabled={
            isRegionSelected ||
            isDepartmentSelected ||
            form.getFieldValue('role') === 1 ||
            form.getFieldValue('role') === 2 ||
            form.getFieldValue('role') === 3
          }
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
      <Form form={form} initialValues={initialValues} labelCol={{ span: 24 }}>
        <Flex style={{ width: '100%' }} justify="space-between">
          {renderRoles()}
          <Divider
            type="vertical"
            style={{
              marginLeft: Spaces.x20,
              marginRight: Spaces.x20,
              height: 'auto',
            }}
          />
          {renderDepartments()}
        </Flex>
        <Flex style={{ width: '100%' }} justify="space-between">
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
