"use client"

import { useEffect, useState, Suspense } from 'react';
import { useRouter } from 'next/compat/router';
import { useSearchParams } from 'next/navigation';

import UseLoginParam from '@/modules/usecases/auth/use-login-param';
import LoadState from '@/utils/load_state';
import { Spin, Flex } from 'antd';


function ExtractPage() {
  const searchParams = useSearchParams();
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [nipEncrypt, setNipEncrypt] = useState<any>('');

  const router = useRouter();

  function onLogin(values: any) {
    new UseLoginParam({
      nip: values,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: () => {
        setLoadState(LoadState.success);
        window.location.href = '/';
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        if (error) {
          window.location.href = '/register';
          setErrorMessage(error?.meta?.message);
          setErrorBody(error?.data?.error);
        }
      },
    }).execute();
  }

  useEffect(() => {
    if (router && !router.isReady) {
      return;
    }

    const nipEncryptec = searchParams.get('encryptedNip');
    onLogin(nipEncryptec);

  }, [router, searchParams]);

  return (
    <div>
      <Flex gap="middle" vertical>
        <Flex gap="middle">
          <Spin tip="Loading" size="large" />
        </Flex>
      </Flex>
    </div>
  );
}
export default function Extract() {
  return (
    <Suspense>
      <ExtractPage />
    </Suspense>
  );
}
