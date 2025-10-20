'use client';

import { CloseOutlined, InboxOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect, useState } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import {
  Form,
  Modal,
  Flex,
  SelectProps,
  Divider,
  Upload,
  message,
  Tag,
} from 'antd';
import CustomSelect from '@/components/select';
import {
  Departments,
  Branchs,
  ConstraintCategory,
} from '@/modules/domain/helpdesk-domain';
import { getPriorityTicket } from '@/utils/constant';

export default function TicketsUserAdd({
  title,
  roles,
  isModalOpen,
  isLoading,  
  category,
  departments,
  branchs,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  roles?: string;
  category?: ConstraintCategory[];
  departments?: Departments[];
  branchs?: Branchs[];
  onCancel?: () => void;
  onSave?: (value: string) => void;
}) {
  type FieldType = {
    category: number;
    department: number;
    file: File[];
    branch: number;
    description: string;
  };
  const [isBranchSelected, setIsBranchSelected] = useState(false);
  const [isDepartmentSelected, setIsDepartmentSelected] = useState(false);
  const [form] = Form.useForm();

  const initialValues = {
    category: '',
    department: '',
    branch: '',
    description: '',
    file: [],
  };

  useEffect(() => {
    form.setFieldsValue({
      category: '',
      department: '',
      branch: '',
      file: [],
      description: '',
    });

    setIsBranchSelected(false);
    setIsDepartmentSelected(false);
  }, [form, isModalOpen]);

  function validateDatas() {
    form
      .validateFields()
      .then((value) => {
        onSave && onSave(value);
      })
      .catch((info) => console.log('Validate Failed: ', info));
  }
  function renderCategory() {
    const categoryOptions: SelectProps['options'] = [];

    category?.map((value) => {
      const color = getPriorityTicket(value.priority ?? '');
      categoryOptions.push({
        label: value.name,
        value: value.id,
        departement: value.departmentId?.name,
        priority: value.priority
      });
    });

    return (
      <Form.Item<FieldType>
        name="category"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          title="Pilih Kategori Kendala"
          placeholder="Pilih Kategori Kendala"
          options={categoryOptions}
          optionRender={(option) => (
              <span>
                {option.data.label} ({option.data.departement}) {" - "} 
                <Tag color={getPriorityTicket(option.data.priority ?? '')}>{option.data.priority}</Tag>
              </span>
          )}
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
          placeholder="Pilih Departemen"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={branchsOptions}
          onChange={(value) => {
            if (value) {
              setIsBranchSelected(true);
              setIsDepartmentSelected(false);
              form.resetFields(['department']);
            } else if (!value) {
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            }
          }}
          disabled={isDepartmentSelected}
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
              form.resetFields(['branch']);
            } else if (!value) {
              setIsBranchSelected(false);
              setIsDepartmentSelected(false);
            }
          }}
          disabled={isBranchSelected}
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
          {renderCategory()}
          {(roles === 'HELPDESK' || roles === 'SUPERADMIN') && (
            <>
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
              {renderBranchs()}
            </>
          )}

          {roles === 'SUPERVISOR' && (
            <>
              <Divider
                type="vertical"
                style={{
                  marginLeft: Spaces.x20,
                  marginRight: Spaces.x20,
                  height: 'auto',
                }}
              />
              {renderBranchs()}
            </>
          )}
        </Flex>
        <Form.Item<FieldType>
          name="description"
          rules={[needInput]}
          style={{ width: '100%' }}
          hasFeedback
        >
          <CustomInput
            inputType="textarea"
            title="Deskripsi"
            placeholder="Deskripsi"
          />
        </Form.Item>
        <Form.Item<FieldType>
          name="file"
          labelCol={{ span: 24 }}
          label="Unggah File"
          style={{ width: '100%' }}
        >
          <Upload.Dragger
            multiple
            listType="picture"
            beforeUpload={(file) => {
              const isLt20M = file.size / 1024 / 1024 < 20;
              if (!isLt20M) {
                message.error('Ukuran file melebihi 20MB');
              }
              return isLt20M;
            }}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Drag File To This Area Or <Button size="large">Click Here</Button>{' '}
              To Upload
            </p>
            <p className="ant-upload-hint">
              Support For a Single Or Bulk Upload.
            </p>
          </Upload.Dragger>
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
