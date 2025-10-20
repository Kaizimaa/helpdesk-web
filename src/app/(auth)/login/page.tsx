'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { Button, Checkbox, Col, Form, Input, Row, Typography } from 'antd';
import styles from './LoginPage.module.css';
import { useRouter } from 'next/navigation';
import { QuestionCircleTwoTone } from '@ant-design/icons';
import { LoginPayload } from '@/modules/domain/helpdesk-domain';
import LoadState from '@/utils/load_state';
import UseLogin from '@/modules/usecases/auth/use-login';
import CustomDialog from '@/components/dialog';
import {
  getFromLocalStorage,
  removeFromLocalStorage,
  saveToLocalStorage,
} from '@/utils/storage';
import { useForm } from 'antd/lib/form/Form';

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

export default function LoginPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const router = useRouter();
  const [form] = useForm<FieldType>();
  useEffect(() => {
    const savedUser = getFromLocalStorage('user');
    if (savedUser) {
      form.setFieldsValue(savedUser);
    }
  }, []);

  function onLogin(values: FieldType) {
    if (values.remember) {
      saveToLocalStorage('user', values);
    } else {
      removeFromLocalStorage('user');
    }
    const payload: LoginPayload = {
      username: values.username,
      password: values.password,
    };

    new UseLogin({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: () => {
        setLoadState(LoadState.success);
        router.push('/');
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error?.meta?.message);
          setErrorBody(error?.data?.error);
        }
      },
    }).execute();
  }
  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <Image src="/helpdesk.jpg" alt="Helpdesk" layout="fill" />
      </div>
      <div className={styles.formContainer}>
        <Image
          src="/logonew.png"
          alt="CMS logo"
          width={200}
          height={150}
          className={styles.logo}
        />
        <div style={{ marginBottom: 64 }}>
          <Typography.Title level={4}>
            Selamat Datang Di HelpDesk! 👍
          </Typography.Title>
          <Typography.Text>
            Silahkan Masukan NIP atau Email Anda Untuk Login !
          </Typography.Text>
        </div>
        <Form
          name="basic"
          form={form}
          initialValues={{ remember: true }}
          onFinish={onLogin}
          className={styles.form}
        >
          <Form.Item<FieldType>
            name="username"
            rules={[
              { required: true, message: 'Mohon Masukan email atau NIP!' },
            ]}
          >
            <Input placeholder="Masukan Email Atau NIP" />
          </Form.Item>

          <Form.Item<FieldType>
            name="password"
            rules={[{ required: true, message: 'Mohon Masukan password!' }]}
          >
            <Input.Password placeholder="Masukan Password" />
          </Form.Item>
          <Row gutter={24} align="stretch">
            <Col span={12}>
              <Form.Item name="remember" valuePropName="checked">
                <Checkbox>Ingatkan Saya</Checkbox>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item style={{ textAlign: 'right' }}>
                <Button
                  type="text"
                  icon={<QuestionCircleTwoTone />}
                  iconPosition="end"
                  onClick={() => router.push('/forgot-password')}
                >
                  Lupa Password
                </Button>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loadState === LoadState.loading}
            >
              Masuk
            </Button>
          </Form.Item>
          <Form.Item>
            <Button onClick={() => router.push('/register')} size="large" block>
              Daftar
            </Button>
          </Form.Item>
        </Form>
        <CustomDialog
          isModalOpen={loadState === LoadState.error}
          title={errorMessage}
          message={errorBody}
          onClose={() => setLoadState(LoadState.idle)}
        />
      </div>
    </div>
  );
}
