'use client'

import CustomDialog, { DialogType } from "@/components/dialog";
import { AUTH_TOKEN } from "@/constant/constant";
import { Spaces } from "@/themes/foundation";
import LoadState from "@/utils/load_state";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Flex, Form, Input, Modal } from "antd";
import { getCookie } from "cookies-next";
import { decode, JwtPayload } from "jsonwebtoken";
import { useEffect, useState } from "react";
import {
    alphanumericSymbolPattern,
    minCharPattern,
    needInput,
    passwordValidator
} from '@/utils/validator';
import { UpdateProfilePayload } from "@/modules/domain/helpdesk-domain";
import { useRouter } from "next/navigation";
import UseUpdateProfile from "@/modules/usecases/users/use-patch-modify-user-profile";

const ProfilePage = () => {

    const [initialProfileValues, setInitialProfileValues] = useState({
        name: '',
        phone: 0,
        email: ''
    });
    const [user, setUser] = useState<any>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [loadState, setLoadState] = useState(LoadState.idle);
    const [errorMessage, setErrorMessage] = useState("");
    const [message, setMessage] = useState("");
    const [form] = Form.useForm();
    const router = useRouter();

    useEffect(() => {
        const token = getCookie(AUTH_TOKEN);
        if (token) {
            try {
                const decodeToken = decode(token) as JwtPayload;
                setUser(decodeToken?.user);
                form.setFieldsValue({
                    name: decodeToken?.user.name,
                    phone: decodeToken?.user.phone,
                    email: decodeToken?.user.email,
                });
            } catch (error) {
                console.error('Error decoding token:', error);
                setLoadState(LoadState.error);
            } finally {
                setLoadState(LoadState.idle);
            }
        } else {
            setLoadState(LoadState.error);
        }
    }, []);

    const onFinish = (val: any) => {
        const payload: UpdateProfilePayload = {
            password: val.password,
        };
        new UseUpdateProfile({
            id: user?.nip,
            payload: payload,
            onStart: () => {
                setLoadState(LoadState.loading);
            },
            onSuccess: (response: any) => {
                console.log(response)

                setLoadState(LoadState.success);
                setIsOpen(false);
                setMessage(response.mesage)
            },
            onError: (error: any) => {
                setLoadState(LoadState.error);
                if (error) {
                    setErrorMessage(error?.meta?.message);
                }
            },
        }).execute();
    }

    return (
        <div>
            <div style={{ marginBottom: Spaces.x16 }}>
                <Button
                    type="link"
                    onClick={() => router.back()}
                    icon={<ArrowLeftOutlined />}
                    style={{ marginBottom: Spaces.x16, paddingLeft: 0 }}
                >
                    Kembali
                </Button>
            </div>

            <Form
                form={form}
                labelCol={{ span: 8 }}
                wrapperCol={{ span: 14 }}
                layout="horizontal"
                style={{ maxWidth: 600 }}
                variant="borderless"
                initialValues={initialProfileValues}
            >
                <Form.Item label="Nama" name="name">
                    <Input readOnly />
                </Form.Item>
                <Form.Item label="No. Telp" name="phone">
                    <Input readOnly />
                </Form.Item>
                <Form.Item label="Email" name="email">
                    <Input readOnly />
                </Form.Item>
                <Form.Item wrapperCol={{ offset: 8 }}>
                    <Button type="primary" htmlType="button" onClick={() => setIsOpen(true)}>
                        Ubah Password
                    </Button>
                </Form.Item>
            </Form>
            <CustomDialog
                isModalOpen={loadState === LoadState.error}
                type={DialogType.error}
                title="Error"
                message={errorMessage}
                isClosable={true}
                onClose={() => setLoadState(LoadState.idle)}
            />
            <CustomDialog
                isModalOpen={loadState === LoadState.success}
                type={DialogType.success}
                title="Berhasil"
                message={message}
                isClosable={true}
                onClose={() => setLoadState(LoadState.idle)}
            />
            <Modal
                width={500}
                title="Ubah Password"
                footer={null}
                destroyOnClose={true}
                open={isOpen}
                onCancel={() => setIsOpen(false)}
            >
                <Form
                    labelCol={{ span: 7 }}
                    wrapperCol={{ span: 600 }}
                    layout="horizontal"
                    style={{ maxWidth: 600, marginTop: 40 }}
                    onFinish={onFinish}
                >
                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            needInput,
                            alphanumericSymbolPattern,
                            minCharPattern
                        ]}>
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        label="Ulangi Password"
                        name="retype_password"
                        dependencies={['password']}
                        rules={[
                            needInput,
                            alphanumericSymbolPattern,
                            minCharPattern,
                            passwordValidator,
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Flex justify="flex-end">
                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="button"
                                onClick={() => setIsOpen(false)}
                                danger >
                                Cancel
                            </Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                style={{ marginLeft: 6 }}
                                loading={loadState === LoadState.loading}
                            >
                                Simpan
                            </Button>
                        </Form.Item>
                    </Flex>
                </Form>
            </Modal>
        </div>
    );
}

export default ProfilePage;

