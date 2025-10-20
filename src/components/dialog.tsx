'use client';

import {
  CheckCircleTwoTone,
  CloseOutlined,
  InfoCircleTwoTone,
  WarningTwoTone,
} from '@ant-design/icons';
import { DialogIconColor } from '@/themes/color_token';
import { FontSize, Heading, Spaces } from '@/themes/foundation';
import { Button, Flex, Image, Modal, Space, Typography } from 'antd';
import PDFViewer from '@/app/_components/pdf';

export enum DialogType {
  error,
  warning,
  success,
}

interface CustomDialogProps {
  type?: DialogType;
  isModalOpen: boolean;
  isLoading?: boolean;
  isClosable?: boolean;
  title: string;
  message: string;
  images?: string | undefined;
  document?: string | undefined;
  closeText?: string;
  primaryText?: string;
  defaultText?: string;
  onClose?: () => void;
  onPrimaryAction?: () => void;
  onDefaultAction?: () => void;
}

export default function CustomDialog({
  type = DialogType.error,
  isModalOpen,
  isLoading,
  isClosable = false,
  title,
  message,
  images,
  document,
  closeText,
  primaryText,
  defaultText,
  onClose,
  onPrimaryAction,
  onDefaultAction,
}: CustomDialogProps) {
  const { Title, Text } = Typography;
  const dialogIcon = () => {
    switch (type) {
      case DialogType.error:
        return (
          <WarningTwoTone
            twoToneColor={DialogIconColor.error}
            style={{ fontSize: '500%', justifyContent: 'center' }}
          />
        );
      case DialogType.success:
        return (
          <CheckCircleTwoTone
            twoToneColor={DialogIconColor.success}
            style={{ fontSize: '500%', justifyContent: 'center' }}
          />
        );
      case DialogType.warning:
        return (
          <InfoCircleTwoTone
            twoToneColor={DialogIconColor.warning}
            style={{ fontSize: '500%', justifyContent: 'center' }}
          />
        );
      default:
        return null;
    }
  };

  const renderButton = () => {
    if (onPrimaryAction && onDefaultAction) {
      return (
        <Flex style={{ width: '100%' }} justify="center">
          <Space size={Spaces.x16}>
            <Button size="large" type="default" onClick={onDefaultAction}>
              {defaultText}
            </Button>
            <Button
              loading={isLoading}
              size="large"
              type="primary"
              onClick={onPrimaryAction}
            >
              {primaryText}
            </Button>
          </Space>
        </Flex>
      );
    } else {
      return (
        <Button size="large" type="primary" onClick={onClose}>
          {typeof closeText === 'undefined' ? 'Kembali ke page' : closeText}
        </Button>
      );
    }
  };

  const renderContent = () => {
    if (images && images.length > 0) {
      return renderImages();
    } else if (document) {
      return renderDocument();
    } else {
      return renderText();
    }
  };

  const renderImages = () => {
    if (!images) return null;
    return (
      <Flex style={{ alignItems: 'center', flexDirection: 'column' }}>
        <Image src={images} />
      </Flex>
    );
  };

  const renderDocument = () => {
    return (
      <Flex style={{ alignItems: 'center', flexDirection: 'column' }}>
        <PDFViewer pdfLink={document} />
      </Flex>
    );
  };

  const renderText = () => {
    return (
      <>
        {dialogIcon()}
        <Typography
          style={{
            textAlign: 'center',
            marginTop: Spaces.x28,
            marginBottom: Spaces.x28,
          }}
        >
          <Title level={Heading.h4}>{title}</Title>
          <Text style={{ fontSize: FontSize.normal }}>{message}</Text>
        </Typography>
        {renderButton()}
      </>
    );
  };

  return (
    <Modal
      style={
        {
          body: {
            width: document && 'fit-content',
            height: document && 'fit-content',
          },
        } as any
      }
      width={'fit-content'}
      open={isModalOpen}
      footer={null}
      destroyOnClose
      closeIcon={
        isClosable ? (
          <CloseOutlined
            onClick={() => {
              if (onDefaultAction && onPrimaryAction) {
                onDefaultAction();
              } else {
                onClose?.();
              }
            }}
          />
        ) : null
      }
    >
      <Flex
        justify="center"
        vertical
        style={{
          margin: Spaces.x32,
          width: document && 'fit-content',
          height: document && 'fit-content',
        }}
      >
        {renderContent()}
      </Flex>
    </Modal>
  );
}
