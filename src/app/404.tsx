'use client';

import { useRouter } from 'next/router';
import Button from 'antd/lib/button';
import Result from 'antd/lib/result';

export default function Page404() {
  const router = useRouter();

  function renderButton() {
    return (
      <Button
        type="primary"
        onClick={() => {
          router.replace('/');
        }}
      >
        Back Home
      </Button>
    );
  }

  return (
    <Result status="404" title="404" subTitle="Sorry, the page you visited does not exist." extra={renderButton()} />
  );
}
