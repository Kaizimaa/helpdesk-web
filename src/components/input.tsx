'use client';

import { CSSProperties } from 'react';
import { FontSize, Spaces } from '@/themes/foundation';
import Flex from 'antd/lib/flex';
import Typography from 'antd/lib/typography';
import Input from 'antd/lib/input';

export default function CustomInput({
  title,
  titleStyle = { fontSize: FontSize.normal },
  style,
  inputType,
  placeholder = 'Input Text',
  defaultValue,
  onChange,
}: {
  title: string;
  titleStyle?: CSSProperties;
  style?: CSSProperties;
  inputType?: 'text' | 'textarea';
  placeholder?: string;
  defaultValue?: any;
  onChange?: (value: any) => void;
}) {
  const { Text } = Typography;
  const InputComponent = inputType === 'textarea' ? Input.TextArea : Input;

  return (
    <Flex vertical style={style}>
      <Text style={titleStyle}>{title}</Text>
      <InputComponent
        style={{ width: '100%', marginTop: Spaces.x8 }}
        size="large"
        defaultValue={defaultValue}
        placeholder={placeholder}
        onChange={onChange}
        autoSize={
          inputType === 'textarea' ? { minRows: 4, maxRows: 6 } : undefined
        }
      />
    </Flex>
  );
}
