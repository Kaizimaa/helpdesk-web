'use client';

import {
  CloseOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from '@ant-design/icons';
import {
  emailPattern,
  minCharPattern,
  needInput,
  numericPattern,
  phonePattern,
} from '@/utils/validator';
import { FontSize, Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import CustomSelect from '@/components/select';
import {
  Form,
  SelectProps,
  Modal,
  Flex,
  Divider,
  Input,
  Typography,
} from 'antd';
import {
  Branchs,
  Departments,
  Regions,
  Roles,
} from '@/modules/domain/helpdesk-domain';

export default function UsersAdd({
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
    nip: string;
    name: string;
    email: string;
    role: number;
    department: number;
    branch: number;
    region: number;
    password: string;
    phone: number;
  };

  const [form] = Form.useForm();

  const [isBranchSelected, setIsBranchSelected] = useState(false);
  const [isDepartmentSelected, setIsDepartmentSelected] = useState(false);
  const [isRegionSelected, setIsRegionSelected] = useState(false);

  const initialValues = {
    nip: '',
    name: '',
    email: '',
    role: '',
    department: '',
    password: '',
    branch: '',
    region: '',
    phone: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      nip: '',
      name: '',
      email: '',
      role: '',
      department: '',
      branch: '',
      region: '',
      password: '',
      phone: '',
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
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={regionsOptions}
          onChange={(value) => {
            if (value) {
              setIsRegionSelected(true);
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            } else if (!value) {
              setIsRegionSelected(false);
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            }
          }}
          disabled={isBranchSelected || isDepartmentSelected}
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
            } else if (!value) {
              setIsRegionSelected(false);
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            }
          }}
          disabled={isRegionSelected || isDepartmentSelected}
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
          options={departmentsOptions}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          onChange={(value) => {
            if (value) {
              setIsDepartmentSelected(true);
              setIsBranchSelected(false);
              setIsRegionSelected(false);
            } else if (!value) {
              setIsRegionSelected(false);
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            }
          }}
          disabled={isBranchSelected || isRegionSelected}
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
          <Form.Item<FieldType>
            name="nip"
            rules={[needInput, numericPattern, minCharPattern]}
            style={{ width: '100%' }}
          >
            <CustomInput
              style={{ marginTop: Spaces.x20 }}
              title="NIP"
              placeholder="NIP"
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
          <Form.Item<FieldType>
            name="name"
            rules={[needInput]}
            style={{ width: '100%' }}
          >
            <CustomInput
              style={{ marginTop: Spaces.x20 }}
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
          <Form.Item<FieldType>
            name="phone"
            rules={[needInput, phonePattern]}
            style={{ width: '100%' }}
          >
            <CustomInput
              style={{ marginTop: Spaces.x20 }}
              title="No Hp"
              placeholder="No Hp"
            />
          </Form.Item>
        </Flex>
        <Flex style={{ width: '100%' }} justify="space-between">
          <Form.Item<FieldType>
            name="email"
            rules={[needInput, emailPattern]}
            style={{ width: '100%' }}
            hasFeedback
          >
            <CustomInput title="Email" placeholder="Email" />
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
            name="password"
            hasFeedback
            rules={[
              { required: true, message: 'Harap Isi Bagian Ini' },
              { min: 8, message: 'Kata Sandi Minimal Harus 8 Karakter!' },
            ]}
            label={
              <Typography.Text style={{ fontSize: FontSize.normal }}>
                Password
              </Typography.Text>
            }
            style={{ width: '100%' }}
            validateFirst
          >
            <Input.Password
              size="large"
              placeholder="Password"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>
        </Flex>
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
