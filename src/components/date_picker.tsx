'use client';

import { CSSProperties } from 'react';
import { FontSize, Spaces } from '@/themes/foundation';
import { Typography, Flex, DatePicker } from 'antd';

export default function CustomDatePicker({
  title,
  titleStyle = { fontSize: FontSize.normal },
  style,
  placeholder = 'Pilih Tanggal',
  format = 'DD MMMM YYYY',
  defaultValue,
  onChange,
}: {
  title: string;
  titleStyle?: CSSProperties;
  style?: CSSProperties;
  isMultiple?: boolean;
  placeholder?: string;
  format?: string;
  defaultValue?: any;
  onChange?: (value: any) => void;
}) {
  const { Text } = Typography;
  return (
    <Flex vertical style={style}>
      <Text style={titleStyle}>{title}</Text>
      <DatePicker
        style={{ width: '100%', marginTop: Spaces.x8 }}
        size="large"
        format={format}
        defaultValue={defaultValue}
        placeholder={placeholder}
        onChange={onChange}
      />
    </Flex>
  );
}
