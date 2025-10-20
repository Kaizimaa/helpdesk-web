'use client';

import { CSSProperties } from 'react';
import { FontSize, Spaces } from '@/themes/foundation';
import Flex from 'antd/lib/flex';
import Select, { SelectProps } from 'antd/lib/select';
import Typography from 'antd/lib/typography';

export default function CustomSelect({
  title,
  titleStyle = { fontSize: FontSize.normal },
  style,
  isMultiple = false,
  placeholder = 'Pilih Item',
  defaultValue,
  disabled,
  allowClear = true,
  options,
  onChange,
}: {
  title: string;
  titleStyle?: CSSProperties;
  style?: CSSProperties;
  isMultiple?: boolean;
  placeholder?: string;
  defaultValue?: any;
  disabled?: boolean;
  allowClear?: boolean;
  options: SelectProps['options'];
  onChange?: (value: any) => void;
}) {
  const { Text } = Typography;
  return (
    <Flex vertical style={style}>
      <Text style={titleStyle}>{title}</Text>
      <Select
        disabled={disabled}
        allowClear={allowClear}
        style={{ width: '100%', marginTop: Spaces.x8 }}
        mode={isMultiple ? 'multiple' : 'tags'}
        size="large"
        defaultValue={isMultiple ? (defaultValue as []) : defaultValue}
        placeholder={placeholder}
        options={options}
        onChange={onChange}
      />
    </Flex>
  );
}
