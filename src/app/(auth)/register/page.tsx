'use client';
import {
  alphanumericSymbolPattern,
  emailPattern,
  minCharPattern,
  needInput,
  passwordValidator,
  phonePattern,
} from '@/utils/validator';
import { Heading, Spaces } from '@/themes/foundation';
import { DialogIconColor } from '@/themes/color_token';
import { Fragment, useEffect, useState } from 'react';
import { StepMenu } from '@/modules/entities/step_menu';
import { useRouter } from 'next/navigation';
import CustomDialog, { DialogType } from '@/components/dialog';
import Images from '@/themes/images';
import LoadState from '@/utils/load_state';
import styles from './register.module.css';
import UseGetNIPValidation from '@/modules/usecases/use-get-nip-validation';
import {
  OTPRequestPayload,
  OTPValidatePayload,
  RegisterPayload,
} from '@/modules/domain/helpdesk-domain';
import UseOTPRequest from '@/modules/usecases/use-otp-request';
import UseOTPValidation from '@/modules/usecases/use-otp-validation';
import UseRegister from '@/modules/usecases/auth/use-register';
import {
  Typography,
  Form,
  StepProps,
  Flex,
  Button,
  Steps,
  Input,
  Statistic,
} from 'antd';
import {
  SafetyOutlined,
  SolutionOutlined,
  UserOutlined,
} from '@ant-design/icons';

export default function Register() {
  type FieldType = {
    nip?: string;
    phone_number?: string;
    fullname?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  };

  const { Title, Text } = Typography;

  const marginBottom = { marginBottom: Spaces.x28 };
  const marginTop = { marginTop: Spaces.x28 };
  const registerModel: RegisterPayload = {};
  let interval: NodeJS.Timeout;
  const [Email, setEmail] = useState<any>('');
  const router = useRouter();
  const [form] = Form.useForm();
  const [otp, setOtp] = useState<string[]>([]);
  const [nip, setNip] = useState<any>([]);
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [loadStateOTP, setLoadStateOTP] = useState(LoadState.idle);
  const [registerPayload, setRegisterPayload] = useState(registerModel);
  const [current, setCurrent] = useState(0);
  const [timer, setTimer] = useState(0);
  const [deadline, setDeadline] = useState(Date.now());
  const [errorMessage, setErrorMessage] = useState('');
  const [errorTitleMessage, setTitleErrorMessage] = useState<any>('');
  const [errorBodyMessage, setBodyErrorMessage] = useState<any>('');
  const [successTitleMessage, setTitleSuccessMessage] = useState<any>('');
  const [successBodyMessage, setBodySuccessMessage] = useState<any>('');

  const images = [
    Images.stepOneImage,
    Images.stepTwoImage,
    Images.stepThreeImage,
  ];


  useEffect(() => {

  }, [deadline])

  const stepMenus: StepMenu[] = [
    {
      id: 0,
      title: 'NIP',
      view: renderStepOne(),
      icon: <UserOutlined />,
    },
    {
      id: 1,
      title: 'Form Pendaftaran',
      view: renderStepTwo(),
      icon: <SolutionOutlined />,
    },
    {
      id: 2,
      title: 'OTP',
      view: renderStepThree(),
      icon: <SafetyOutlined />,
    },
  ];

  const items: StepProps[] = stepMenus.map((item) => ({
    key: item.title,
    title: item.title,
    icon: item.icon,
  }));

  function onNext(values: FieldType) {
    if (current === 0) {
      onNipValidation(values);
    } else if (current === 1) {
      onRegister(values);
    }
  }

  function onNipValidation(values: FieldType) {
    let newRegisterPayload = registerPayload;
    newRegisterPayload = {
      nip: values.nip,
    };
    setNip(newRegisterPayload);

    new UseGetNIPValidation({
      nip: values.nip !== undefined ? values.nip : '',
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (val) => {
        setBodySuccessMessage(val.message);
        setTitleSuccessMessage('Berhasil');
        setLoadState(LoadState.success);
        setCurrent(current + 1);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        setTitleErrorMessage(error.meta?.message);
        setBodyErrorMessage(error.data?.error);
      },
    }).execute();
  }

  function onRequestOTP() {
    let email: string | undefined = Email;

    const payload: OTPRequestPayload = {
      email: email,
    };
    new UseOTPRequest({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: () => {
        setLoadState(LoadState.success);
        setDeadline(Date.now() + 1 * 60 * 1000);
        startTimer(60);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        setTitleErrorMessage(error?.message);
        setBodyErrorMessage(error?.data?.error);
      },
    }).execute();
  }

  function onSubmitOTP() {
    let count = 0;
    otp.forEach((item: string) => {
      if (item === '') {
        count += 1;
      }
    });

    if (count === otp.length) {
       ('Harap isi bagian ini');
    } else {
      onValidationOTP();
    }
  }

  function onValidationOTP() {
    const payload: OTPValidatePayload = {
      nip: nip.nip,
      otp: otp.join(''),
    };
    new UseOTPValidation({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (value) => {
        setLoadStateOTP(LoadState.success);
        setBodySuccessMessage(value.message);
        setTitleSuccessMessage('Berhasil');
      },
      onError: (error: any) => {
        console.log("valida", error)
        setLoadState(LoadState.error);
        setTitleErrorMessage(error?.message);
        setBodyErrorMessage(error?.data?.error);
      },
    }).execute();
  }

  function onRegister(val: RegisterPayload) {
    const payload = {
      nip: nip.nip,
      name: val.fullname,
      email: val.email,
      phone: val.phone_number,
      password: val.password,
    };
    setEmail(payload.email);

    new UseRegister({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (value: any) => {
        startTimer(60);
        setLoadState(LoadState.success);
        setCurrent(current + 1);
        const newDeadline = Date.now() + 1 * 60 * 1000;
        setDeadline(newDeadline);
        setBodySuccessMessage(value.message);
        setTitleSuccessMessage('Berhasil');
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        setTitleErrorMessage(error?.message);
        setBodyErrorMessage(error?.data?.error);
      },
    }).execute();
  }

  function setOTPValue(values: string[]) {
    setOtp(values);
    if (values.length > 0) {
      setErrorMessage('');
    }
  }

  function backToHome() {
    router.replace('/login');
  }

  function startTimer(timer: number) {
    interval = setInterval(() => {
      timer -= 1;
      setTimer(timer);
      if (timer === 0) clearInterval(interval);
    }, 1000);
  }

  function renderStepOne() {
    return (
      <div className={styles.container}>
        <Flex justify="center">
          <img className={styles.logo} src={Images.logoCmsDark} alt="logo" />
        </Flex>
        <Typography style={{ textAlign: 'center', marginTop: Spaces.x24 }}>
          <Title level={Heading.h4}>Masukan NIP Anda !</Title>
        </Typography>
        <Form
          name="basic"
          layout="vertical"
          style={{ marginTop: Spaces.x32 }}
          onFinish={onNext}
        >
          <Form.Item<FieldType>
            style={marginBottom}
            name="nip"
            rules={[needInput]}
          >
            <Input size="large" placeholder="NIP" />
          </Form.Item>
          <Form.Item style={marginBottom}>
            <Button
              style={marginBottom}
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
          onClose={() => setLoadState(LoadState.idle)}
        />
      </div>
    );
  }

  function renderStepTwo() {
    return (
      <div className={styles.container}>
        <Flex justify="center">
          <img className={styles.logo} src={Images.logoCmsDark} />
        </Flex>
        <Typography style={{ textAlign: 'center' }}>
          <Title level={Heading.h4}>Form Pendaftaran</Title>
        </Typography>
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: Spaces.x32 }}
          onFinish={onNext}
        >
          <Form.Item<FieldType>
            style={marginBottom}
            name="fullname"
            rules={[needInput]}
          >
            <Input size="large" placeholder="Nama Lengkap" />
          </Form.Item>
          <Form.Item<FieldType>
            style={marginBottom}
            name="phone_number"
            rules={[needInput, phonePattern]}
          >
            <Input size="large" placeholder="Nomor Telepon" />
          </Form.Item>
          <Form.Item<FieldType>
            style={marginBottom}
            name="email"
            rules={[needInput, emailPattern]}
          >
            <Input size="large" placeholder="Email" />
          </Form.Item>
          <Form.Item<FieldType>
            style={marginBottom}
            name="password"
            rules={[
              needInput,
              alphanumericSymbolPattern,
              minCharPattern
            ]}
          >
            <Input.Password size="large" placeholder="Kata Sandi" />
          </Form.Item>
          <Form.Item<FieldType>
            style={marginBottom}
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              needInput,
              alphanumericSymbolPattern,
              minCharPattern,
              passwordValidator,
            ]}
          >
            <Input.Password size="large" placeholder="Konfirmasi Kata Sandi" />
          </Form.Item>
          <Form.Item style={marginBottom}>
            <Button
              style={marginBottom}
              size="large"
              block
              type="primary"
              htmlType="submit"
              loading={loadState === LoadState.loading}
            >
              Submit
            </Button>
          </Form.Item>
        </Form>
        <CustomDialog
          type={DialogType.success}
          isModalOpen={loadState === LoadState.success}
          title={successTitleMessage}
          message={successBodyMessage}
          onClose={() => setLoadState(LoadState.idle)}
        />
      </div>
    );
  }

  function renderStepThree() {
    return (
      <div className={styles.container}>
        <Flex justify="center">
          <img className={styles.logo} src={Images.logoCmsDark} />
        </Flex>
        <Typography style={{ textAlign: 'center' }}>
          <Title level={Heading.h4}>Verifikasi Kode OTP</Title>
          <Text>
            Kode ini telah dikirimkan ke email {registerPayload.email}
          </Text>
        </Typography>
        <Flex
          gap={Spaces.x8}
          style={{
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Statistic.Countdown
            title="Dikirim Ulang Dalam"
            value={deadline}
            style={{ marginTop: Spaces.x12 }}
            onFinish={() => {}}
          />
          <Input.OTP
            size="large"
            length={5}
            value={otp.join('')}
            status={errorMessage === '' ? '' : 'error'}
            style={{ marginTop: Spaces.x28, width: '250px' }}
            onChange={(value: string) => setOTPValue([value])}
          />
        </Flex>
        <Typography style={{ textAlign: 'center', marginTop: Spaces.x16 }}>
          <Text style={{ color: DialogIconColor.error }}>{errorMessage}</Text>
        </Typography>
        <Button
          style={{ ...marginBottom, ...marginTop }}
          size="large"
          block
          type="primary"
          loading={loadState === LoadState.loading}
          onClick={onSubmitOTP}
        >
          Submit
        </Button>
        <Button
          disabled={timer > 0}
          style={marginBottom}
          block
          type="link"
          onClick={() => onRequestOTP()}
        >
          Kirim Ulang OTP
        </Button>
        <CustomDialog
          type={DialogType.success}
          isModalOpen={loadState === LoadState.success}
          title={successTitleMessage}
          message={successBodyMessage}
          onClose={() => setLoadState(LoadState.idle)}
        />
        <CustomDialog
          type={DialogType.success}
          isModalOpen={loadStateOTP === LoadState.success}
          title={successTitleMessage}
          message={successBodyMessage}
          onClose={() => {
            setLoadState(LoadState.idle);
            router.push('/login');
          }}
          closeText='Kembali ke Login Page'
        />
      </div>
    );
  }

  return (
    <Fragment>
      <Flex justify="space-between" align="center">
        <img
          className={styles.img_container}
          src={images[current]}
          alt="step image"
        />
        <div className={styles.form_container}>
          {stepMenus[current].view}
          <Steps current={current} items={items} />
        </div>
      </Flex>
      <CustomDialog
        type={DialogType.error}
        isModalOpen={loadState === LoadState.error}
        title={errorTitleMessage}
        message={errorBodyMessage}
        onClose={() => setLoadState(LoadState.idle)}
      />
    </Fragment>
  );
}
