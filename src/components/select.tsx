'use client';

import { CSSProperties } from 'react';
import { FontSize, Spaces } from '@/themes/foundation';
import { SelectProps, Typography, Flex, Select } from 'antd';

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
  optionRender,
  onChange,
  showSearch = true,
  filterOption,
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
  optionRender?: SelectProps['optionRender'];
  onChange?: (value: any) => void;
  showSearch?: boolean;
  filterOption?: (input: string, option: any) => boolean;
}) {
  const { Text } = Typography;
  return (
    <Flex vertical style={style}>
      <Text style={titleStyle}>{title}</Text>
      <Select
        disabled={disabled}
        allowClear={allowClear}
        showSearch={showSearch}
        filterOption={filterOption}
        style={{ width: '100%', marginTop: Spaces.x8 }}
        // mode={isMultiple ? 'multiple' : 'tags'}
        size="large"
        defaultValue={isMultiple ? (defaultValue as []) : defaultValue}
        placeholder={placeholder}
        options={options}
        onChange={onChange}
        optionRender={optionRender}
      />
    </Flex>
  );
}
