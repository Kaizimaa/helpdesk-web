'use client';

import { CloseOutlined, InboxOutlined } from '@ant-design/icons';
import { needInput } from '@/utils/validator';
import { Spaces } from '@/themes/foundation';
import { useEffect } from 'react';
import Button from 'antd/lib/button';
import CustomInput from '@/components/input';
import { Form, Modal, Flex, Upload, message } from 'antd';

export default function ClosedTicket({
  title,
  isModalOpen,
  isLoading,
  onCancel,
  onSave,
}: {
  title: string;
  isModalOpen: boolean;
  isLoading: boolean;
  onCancel?: () => void;
  onSave?: (value: string) => void;
}) {
  type FieldType = {
    description: string;
    attachments: File[];
  };
  const [form] = Form.useForm();
  const initialValues = {
    description: '',
    attachments: [],
  };

  useEffect(() => {
    form.setFieldsValue({
      description: '',
      attachments: [],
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
          name="attachments"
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
