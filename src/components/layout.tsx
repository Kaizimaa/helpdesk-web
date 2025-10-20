'use client';
import React, { useState, useEffect } from 'react';
import { Layout, Menu, Space, theme, Typography, Button } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { ProfileComponent } from './header/profile';
import useMenuItems from '@/components/menuitem';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';

const { Header, Content, Footer, Sider } = Layout;

export default function LayoutPage({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const router = useRouter();
  const items = useMenuItems();

  const disable = ['/login', '/register', '/forgot-password'];
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMenuClick = (e: { key: string }) => {
    router.push(e.key);
    setOpenKeys([e.key]);
    localStorage.setItem('openKeys', JSON.stringify([e.key]));
  };

  return disable.includes(pathname) ? (
    <>{children}</>
  ) : (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        theme="light"
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        breakpoint="md"
        collapsedWidth={isMobile ? 0 : 80}
        trigger={null}
        width={250}
      >
        <Space className="logo-space">
          <img src="/logonew.png" alt="CMS logo" width={100} height={70} />
          {!collapsed && (
            <Typography.Title level={4}>HelpDesk</Typography.Title>
          )}
        </Space>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{ position: 'absolute', top: '15px', right: '-40px' }}
        />
        <Menu
          theme="light"
          defaultSelectedKeys={openKeys}
          mode="inline"
          items={items}
          defaultOpenKeys={openKeys}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header style={{ background: colorBgContainer }}>
          {isMobile && (
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ marginLeft: '16px' }}
            />
          )}
          <ProfileComponent />
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <div
            style={{
              marginTop: 24,
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children}
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Copyright © 1999 - {new Date().getFullYear()} PT. CMS Maju Sejahtra.
          All rights reserved.
        </Footer>
      </Layout>
    </Layout>
  );
}
