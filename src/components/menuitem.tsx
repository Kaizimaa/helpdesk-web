'use client';
import React, { useEffect, useState, useCallback } from 'react';
import {
  TagOutlined,
  UserOutlined,
  BarChartOutlined,
  UserSwitchOutlined,
  TeamOutlined,
  GlobalOutlined,
  ApartmentOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  AppstoreOutlined,
  IdcardOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { AUTH_TOKEN } from '@/constant/constant';
import { decode, JwtPayload } from 'jsonwebtoken';
import { getCookie } from 'cookies-next';

type MenuItem = Required<MenuProps>['items'][number];

function getItems(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group',
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type,
  } as MenuItem;
}

export default function useMenuItems() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [roles, setRoles] = useState<string | null>(null);

  useEffect(() => {
    getInfo();
  }, [getCookie(AUTH_TOKEN)]);
  function getInfo() {
    const token = getCookie(AUTH_TOKEN);
    if (token) {
      const decodeToken = decode(token) as JwtPayload;
      const userRoles = decodeToken?.user?.role?.name;
      setRoles(userRoles);
    }
  }
  useEffect(() => {
    if (roles !== null) {
      const items: MenuItem[] = [
        getItems(
          'Dashboard',
          '/',
          <BarChartOutlined />,
          [getItems('Dashboard', '/', <BarChartOutlined />)],
          'group',
        ),
        getItems(
          'Ticket',
          'sub1',
          <TagOutlined />,
          [getItems('Ticket', '/ticket', <TagOutlined />)],
          'group',
        ),
      ];

      if (roles === 'SUPERADMIN') {
        items.push(
          getItems(
            'Managements',
            '/managements',
            <AppstoreOutlined />,
            [
              getItems('Roles', '/roles', <UserSwitchOutlined />),
              getItems('Departements', '/departements', <TeamOutlined />),
              getItems('Regions', '/regions', <GlobalOutlined />),
              getItems('Branchs', '/branchs', <ApartmentOutlined />),
              getItems('Users', '/users', <UserOutlined />),
              getItems('Employee', '/employee', <IdcardOutlined />),
              getItems(
                'Constraint Category',
                '/constraint-category',
                <ExclamationCircleOutlined />,
              ),
              getItems(
                'Target Completion',
                '/target-completion',
                <CheckCircleOutlined />,
              ),
              getItems(
                'Working Hour',
                '/working-hour',
                <ClockCircleOutlined />,
              ),
            ],
            'group',
          ),
        );
      }

      if (roles === 'HELPDESK') {
        items.push(
          getItems(
            'Managements',
            '/managements',
            <UserOutlined />,
            [
              getItems(
                'Constraint Category',
                '/constraint-category',
                <ExclamationCircleOutlined />,
              ),
              getItems(
                'Working Hour',
                '/working-hour',
                <ClockCircleOutlined />,
              ),
            ],
            'group',
          ),
        );
      }

      setMenuItems(items);
    }
  }, [roles]);

  return menuItems;
}
