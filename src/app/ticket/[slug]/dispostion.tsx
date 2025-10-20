'use client';

import { CloseOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex, SelectProps } from 'antd';
import CustomSelect from '@/components/select';
import { Users } from '@/modules/domain/helpdesk-domain';

export default function DispositionTicket({
  title,
  isModalOpen,
  isLoading,
  user,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  user: Users[];
  onCancel?: () => void;
  onSave?: (value: string) => void;
}) {
  type FieldType = {
    user: number;
    description: string;
  };
  const [form] = Form.useForm();
  const initialValues = {
    user: '',
    description: '',
  };

  useEffect(() => {
    form.setFieldsValue({
      user: [],
      description: '',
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
  function renderUsers() {
    const userOptions: SelectProps['options'] = [];
    user?.map((value) => {
      userOptions.push({
        label: `${value.name} (${value.role?.name} - ${value.organize?.department?.name})`,
        value: value.nip,
      });
    });
    console.log(user);

    return (
      <Form.Item<FieldType>
        name="user"
        rules={[needInput]}
        style={{ width: '100%' }}
      >
        <CustomSelect
          style={{ marginTop: Spaces.x20, width: '100%' }}
          title="Pilih User"
          placeholder="Pilih User"
          showSearch
          filterOption={(input, option) =>
            option.label.toLowerCase().includes(input.toLowerCase())
          }
          options={userOptions}
        />
      </Form.Item>
    );
  }
  return (
    <Modal
      width={500}
      title={title}
      open={isModalOpen}
      footer={null}
      destroyOnClose={true}
      closeIcon={<CloseOutlined onClick={() => onCancel && onCancel()} />}
    >
      <Form form={form} initialValues={initialValues}>
        {renderUsers()}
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
