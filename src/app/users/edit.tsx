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
import {
  Branchs,
  Departments,
  Regions,
  Roles,
} from '@/modules/domain/helpdesk-domain';

export default function UsersEdit({
  isModalOpen,
  title,
  isLoading,
  roles,
  departments,
  branchs,
  regions,
  values,
  onCancel,
  onSave,
}: {
  isModalOpen: boolean;
  title: string;
  values: any;
  roles?: Roles[];
  departments?: Departments[];
  branchs?: Branchs[];
  regions?: Regions[];
  isLoading?: boolean;
  onCancel?: () => void;
  onSave?: (config: string) => void;
}) {
  type FieldType = {
    isActive: boolean;
    isDeleted: boolean;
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
  useEffect(() => {
    form.setFieldsValue({
      nip: values?.nip,
      name: values?.name,
      email: values?.email,
      role: values?.roleId,
      password: values?.password || '',
      department: values?.departmentId,
      branch: values?.branchId,
      region: values?.regionId,
      phone: values?.phone,
      isActive: values?.isActive,
      isDeleted: values?.isDelete,
    });
    setIsBranchSelected(false);
    setIsDepartmentSelected(false);
    setIsRegionSelected(false);
  }, [form, values?.name, isModalOpen]);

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
        label="Role"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <Select
          showSearch
          style={{ width: '100%' }}
          size="large"
          placeholder="Pilih Role"
          options={rolesOptions}
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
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
      <Form.Item<FieldType>
        name="region"
        style={{ width: '100%' }}
        label="Area"
      >
        <Select
          showSearch
          style={{ width: '100%' }}
          size="large"
          placeholder="Pilih Area"
          options={regionsOptions}
          allowClear={true}
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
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
      <Form.Item<FieldType>
        name="branch"
        style={{ width: '100%' }}
        label="Cabang"
      >
        <Select
          showSearch
          style={{ width: '100%' }}
          placeholder="Pilih Cabang"
          size="large"
          options={branchsOptions}
          allowClear={true}
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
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
      <Form.Item<FieldType>
        name="department"
        label="Departemen"
        style={{ width: '100%' }}
      >
        <Select
          showSearch
          style={{ width: '100%' }}
          placeholder="Pilih Departemen"
          size="large"
          allowClear={true}
          filterOption={(input, option) => {
            return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
          }}
          options={departmentsOptions}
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
      <Form form={form} labelCol={{ span: 24 }}>
        <Flex style={{ width: '100%' }} justify="space-between">
          <Form.Item<FieldType>
            name="nip"
            rules={[needInput, numericPattern, minCharPattern]}
            style={{ width: '100%' }}
            label="NIP"
          >
            <Input placeholder="NIP" size="large" />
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
            label="Nama"
          >
            <Input size="large" placeholder="Nama" />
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
            label="No Hp"
          >
            <Input size="large" placeholder="No Hp" />
          </Form.Item>
        </Flex>
        <Flex style={{ width: '100%' }} justify="space-between">
          <Form.Item<FieldType>
            name="email"
            rules={[needInput, emailPattern]}
            style={{ width: '100%' }}
            hasFeedback
            label="Email"
          >
            <Input placeholder="Email" size="large" />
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
              { min: 8, message: 'Kata Sandi Minimal Harus 8 Karakter!' },
            ]}
            label="Password"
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
        <Flex style={{ width: '100%' }}>
          <Form.Item<FieldType>
            name="isActive"
            rules={[needInput]}
            label="Status User"
          >
            <Radio.Group size="large">
              <Radio.Button value={true}>Akitf</Radio.Button>
              <Radio.Button value={false}>Tidak Aktif</Radio.Button>
            </Radio.Group>
          </Form.Item>
          <Form.Item<FieldType>
            name="isDeleted"
            rules={[needInput]}
            label="Hapus"
          >
            <Radio.Group size="large">
              <Radio.Button value={true}>Iya</Radio.Button>
              <Radio.Button value={false}>Tidak</Radio.Button>
            </Radio.Group>
          </Form.Item>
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
