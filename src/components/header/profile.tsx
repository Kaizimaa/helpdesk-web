'use client';
import React, { useEffect, useState } from 'react';
import { Dropdown, Avatar, Badge, MenuProps } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { getCookie } from 'cookies-next';
import { decode } from 'jsonwebtoken';
import UseLogout from '@/modules/usecases/auth/use-logout';
import LoadState from '@/utils/load_state';
import { useRouter } from 'next/navigation';
import CustomDialog from '../dialog';
import { AUTH_TOKEN } from '@/constant/constant';
import ProfilePage from '@/app/profile/page';

export function ProfileComponent() {
  const [userInfo, setUserInfo] = useState<any>(null);
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [isLogout, setIsLogout] = useState(false);
  const router = useRouter();

  const items: MenuProps['items'] = [
    {
      key: '/profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => router.push('/profile')
    },
    {
      type: 'divider',
    },
    {
      key: '/login',
      icon: <LogoutOutlined />,
      label: 'Keluar',
      onClick: () => {
        setIsLogout(!isLogout);
      },
    },
  ];

  function onLogout() {
    new UseLogout({
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: () => {
        setLoadState(LoadState.success);
        router.replace('/login');
      },
      onError: () => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }

  useEffect(() => {
    const authToken = getCookie(AUTH_TOKEN);
    if (authToken) {
      try {
        const decodedToken = decode(authToken);
        setUserInfo(decodedToken);
      } catch (error) {
        console.error('Failed to decode token:', error);
      }
    }
  }, []);

  return (
    <div style={{ float: 'right' }}>
      <Dropdown menu={{ items }} placement="bottomRight">
        <Badge style={{ float: 'right' }}>
          <Avatar icon={<UserOutlined />} />{' '}
          {userInfo ? userInfo.user?.name : 'User'}
        </Badge>
      </Dropdown>
      <CustomDialog
        isModalOpen={isLogout}
        isLoading={loadState === LoadState.loading}
        isClosable={true}
        title={'Apakah anda ingin keluar?'}
        message={'Jika ingin keluar dari halaman ini silahkan klik Lanjutkan'}
        defaultText="Batalkan"
        onDefaultAction={() => setIsLogout(!isLogout)}
        primaryText="Lanjutkan"
        onPrimaryAction={() => {
          setIsLogout(!isLogout);
          onLogout();
        }}
      />
    </div>
  );
}
