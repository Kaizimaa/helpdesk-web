'use client';
import { Spaces, Heading } from '@/themes/foundation';
import LoadState from '@/utils/load_state';
import { needInput } from '@/utils/validator';
import { Button, Form, Input, Typography } from 'antd';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CustomDialog, { DialogType } from '@/components/dialog';
import UseForgotPassword from '@/modules/usecases/auth/use-forgot-password';
import styles from './forgot.module.css';
import Image from 'next/image';

export default function ForgotPasswordPage() {
  const [loadState, setLoadState] = useState<LoadState>(LoadState.idle);
  const [errorTitleMessage, setTitleErrorMessage] = useState('');
  const [errorBodyMessage, setBodyErrorMessage] = useState('');
  const [successTitleMessage, setTitleSuccessMessage] = useState('');
  const [successBodyMessage, setBodySuccessMessage] = useState('');
  const router = useRouter();

  function backToHome() {
    router.push('/login');
  }

  const onFinish = (value: any) => {
    onSubmit(value);
  };

  function onSubmit(val: any) {
    new UseForgotPassword({
      payload: val.value,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (val: any) => {
        setBodySuccessMessage(val.message);
        setTitleSuccessMessage('Berhasil');
        setLoadState(LoadState.success);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        setTitleErrorMessage(error?.message);
        setBodyErrorMessage(error?.data?.error);
      },
    }).execute();
  }

  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <Image src="/step2.jpg" alt="Helpdesk" layout="fill" />
      </div>
      <div className={styles.formContainer}>
        <Image
          src="/logonew.png"
          alt="CMS logo"
          width={200}
          height={150}
          className={styles.logo}
        />
        <div style={{ marginBottom: 20 }}>
          <Typography.Title level={Heading.h4}>
            Masukan Email Untuk Verifikasi 👍
          </Typography.Title>
        </div>
        <Form
          name="basic"
          layout="vertical"
          className={styles.form}
          onFinish={onFinish}
        >
          <Form.Item
            style={{ marginBottom: Spaces.x16 }}
            name="value"
            rules={[needInput]}
          >
            <Input size="large" placeholder="NIP Atau Email" />
          </Form.Item>
          <Form.Item style={{ marginBottom: Spaces.x16 }}>
            <Button
              style={{ marginBottom: Spaces.x16 }}
              size="large"
              block
              type="primary"
              htmlType="submit"
              loading={loadState === LoadState.loading}
            >
              Submit
            </Button>
            <Button block size="large" onClick={backToHome}>
              Kembali ke Login
            </Button>
          </Form.Item>
        </Form>
        <CustomDialog
          type={DialogType.success}
          isModalOpen={loadState === LoadState.success}
          title={successTitleMessage}
          message={successBodyMessage}
          closeText='Kembali ke Login Page'
          onClose={() => {
            setLoadState(LoadState.idle);
            router.push('/login');
          }}
        />
        <CustomDialog
          type={DialogType.error}
          isModalOpen={loadState === LoadState.error}
          title={errorTitleMessage}
          message={errorBodyMessage}
          onClose={() => setLoadState(LoadState.idle)}
        />
      </div>
    </div>
  );
}
