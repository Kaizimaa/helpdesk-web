'use client';

import { CSSProperties } from 'react';
import { FontSize, FontWeight } from '@/themes/foundation';
import Flex from 'antd/lib/flex';
import Typography from 'antd/lib/typography';

export default function TitleText({
  title,
  text,
  isVertical = true,
  isBlock = false,
  titleStyle = { fontSize: FontSize.large, fontWeight: FontWeight.semiBold },
  textStyle = { fontSize: FontSize.normal },
}: {
  title: string;
  text: string;
  isVertical?: boolean;
  isBlock?: boolean;
  titleStyle?: CSSProperties;
  textStyle?: CSSProperties;
}) {
  const { Text } = Typography;

  return (
    <Flex vertical={isVertical} style={{ width: isBlock ? '100%' : 'fit-content' }}>
      <Text style={titleStyle}>{title}</Text>
      <Text style={textStyle}>{text}</Text>
    </Flex>
  );
}
