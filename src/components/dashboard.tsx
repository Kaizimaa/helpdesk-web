'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Row, Col, Flex, Typography, DatePicker } from 'antd';
import PriorityStatistic from './statistic';
import UseGetDashboard from '@/modules/usecases/dashboard/use-get-dashboard';
import { Spaces, Heading } from '@/themes/foundation';
import { Column, Pie } from '@ant-design/charts';
import { Dashboard } from '@/modules/domain/helpdesk-domain';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/id';
import { getCookie } from 'cookies-next';
import { AUTH_TOKEN } from '@/constant/constant';
import { decode, JwtPayload } from 'jsonwebtoken';

const startDate = dayjs().startOf('month');
const endDate = dayjs();

const TicketStatistics = ({ ticketConstraints }: any) => (
  <Row gutter={16}>
    {ticketConstraints.map(
      ({
        priority,
        total,
        percent,
      }: {
        priority: string;
        total: number;
        percent: number;
      }) => (
        <Col span={6} key={priority}>
          <PriorityStatistic
            priority={priority}
            total={total}
            percent={
              typeof percent === 'number'
                ? `${Number(percent.toFixed(1)) * 100}`
                : ''
            }
          />
        </Col>
      ),
    )}
  </Row>
);

function DashboardPie({ ticketStatusPieCharts }: any) {
  const config = {
    title: 'Tiket Status',
    appendPadding: 10,
    data: ticketStatusPieCharts,
    angleField: 'total',
    colorField: 'status',
    percent: true,
    label: {
      text: ({ total, percent }: { percent: number; total: number }) => {
        if (total * 100 === 0) {
          return '';
        }
        return `${(percent * 100).toFixed(1)}%`;
      },
      fill: '#fff',
      fontSize: 18,
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
      active: { fill: 'red', linkFillOpacity: 0.5 },
    },
    interactions: [
      {
        type: 'element-active',
      },
      { type: 'legend-active' },
    ],
  };
  return (
    <div>
      <Pie {...config} />
    </div>
  );
}

function DashboardColumnStatusMontly({ ticketMontlyCharts }: any) {
  const formattedData = ticketMontlyCharts.flatMap((item: any) =>
    item.ticketStatus.map((statusItem: any) => ({
      month: item.month,
      status: statusItem.status,
      total: statusItem.total,
    })),
  );

  const config = {
    data: formattedData,
    title: 'Status Tiket Bulanan',
    isGroup: true,
    xField: 'month',
    yField: 'total',
    seriesField: 'status',
    label: {
      text: ({ total }: { total: number }) => {
        if (total === 0) {
          return '';
        }
        return `${total}`;
      },
      textBaseline: 'bottom',
    },
    colorField: 'status',
    style: {
      radiusTopLeft: 10,
      radiusTopRight: 10,
    },
  };

  return <Column {...config} />;
}

function DashboardColumnStatusDaily({ ticketDailyCharts }: any) {
  const formattedData = ticketDailyCharts.flatMap((item: any) =>
    item.ticketDaily.flatMap((daily: any) => {
      const totalSum = daily.ticketStatus.reduce(
        (sum: number, statusItem: any) => sum + statusItem.total,
        0
      );
      if (totalSum === 0) {
        return [];
      }
      return daily.ticketStatus.map((statusItem: any) => ({
        date: daily.date,
        status: statusItem.status,
        total: statusItem.total,
      }));
    })
  );
  const config = {
    data: formattedData,
    title: 'Status Tiket Harian',
    isGroup: true,
    xField: 'date',
    yField: 'total',
    seriesField: 'status',
    label: {
      text: ({ total }: { total: number }) => {
        if (total === 0) {
          return '';
        }
        return `${total}`;
      },
      textBaseline: 'bottom',
    },
    colorField: 'status',
    style: {
      radiusTopLeft: 10,
      radiusTopRight: 10,
    },
  };
  return <Column {...config} />;
}

function DashboardRegion({ ticketRegionCharts }: any) {
  const config = {
    data: ticketRegionCharts,
    title: 'Tiket Per Area',
    xField: 'name',
    yField: 'total',
    label: {
      text: (d: any) => {
        if (d.total === 0) {
          return '';
        }
        return `${d.total.toFixed(0)}`;
      },
      textBaseline: 'bottom',
    },
    colorField: 'total',
    style: {
      radiusTopLeft: 10,
      radiusTopRight: 10,
    },
  };

  return <Column {...config} />;
}

function DashboardBranch({ ticketBranchCharts }: any) {
  const formattedData = ticketBranchCharts.map((item: any) => ({
    name: item.name ? item.name.replace('Kantor Cabang ', '') : '',
    total: item.total,
  }));

  const config = {
    data: formattedData,
    title: 'Tiket Per Cabang',
    xField: 'name',
    yField: 'total',
    label: {
      text: (d: any) => {
        if (d.total === 0) {
          return '';
        }
        return `${d.total.toFixed(0)}`;
      },
      textBaseline: 'bottom',
    },
    slider: {
      x: {
        values: [0.1, 0.8],
      },
    },
    colorField: 'total',
    style: {
      radiusTopLeft: 10,
      radiusTopRight: 10,
    },
  };

  return <Column {...config} />;
}

function DashboardConstraint({ ticketConstraintCategoryCharts }: any) {
  const config = {
    data: ticketConstraintCategoryCharts,
    title: 'Constraint Category',
    xField: 'name',
    yField: 'total',
    label: {
      text: (d: any) => {
        if (d.total === 0) {
          return '';
        }
        return `${d.total.toFixed(0)}`;
      },
      textBaseline: 'bottom',
    },
    colorField: 'total',
    style: {
      radiusTopLeft: 10,
      radiusTopRight: 10,
    },
  };

  return <Column {...config} />;
}

export default function DashboardPage() {
  const [roles, setRoles] = useState<string | undefined>(undefined);
  const [dashboardData, setDashboardData] = useState<{
    ticketConstraints: Dashboard[];
    ticketMontlyCharts: Dashboard[];
    ticketStatusPieCharts: Dashboard[];
    ticketRegionCharts: Dashboard[];
    ticketBranchCharts: Dashboard[];
    ticketConstraintCategoryCharts: Dashboard[];
    ticketDailyCharts: Dashboard[];
  }>({
    ticketConstraints: [],
    ticketMontlyCharts: [],
    ticketStatusPieCharts: [],
    ticketRegionCharts: [],
    ticketBranchCharts: [],
    ticketConstraintCategoryCharts: [],
    ticketDailyCharts: [],
  });
  const [date, setDate] = useState<any>([
    startDate.format('YYYY-MM-DD'),
    endDate.format('YYYY-MM-DD'),
  ]);

  function getInfo() {
    const token = getCookie(AUTH_TOKEN);
    if (token) {
      const decodeToken = decode(token) as JwtPayload;
      const roles = decodeToken?.user?.role?.name;
      setRoles(roles);
    }
  }

  useEffect(() => {
    getInfo();
    onGetDashboard();
  }, [date]);

  function onGetDashboard() {
    new UseGetDashboard({
      start: date ? date[0] : '',
      end: date ? date[1] : '',
      onStart: () => { },
      onSuccess: (response: any) => {
        setDashboardData({
          ticketConstraints: response.ticketConstraints,
          ticketMontlyCharts: response.ticketMontlyCharts,
          ticketStatusPieCharts: response.ticketStatusPieCharts,
          ticketRegionCharts: response.ticketRegionCharts,
          ticketBranchCharts: response.ticketBranchCharts,
          ticketConstraintCategoryCharts: response.ticketConstraintCategoryCharts,
          ticketDailyCharts: response.ticketDailyCharts,
        });
      },
      onError: () => { },
    }).execute();
  }

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Dashboard
        </Typography.Title>

        <div style={{ width: Spaces.x16 }} />
        <DatePicker.RangePicker
          disabledDate={(current: Dayjs) => {
            return current > dayjs().endOf('month');
          }}
          style={{ width: '50%', float: 'right' }}
          size="large"
          onChange={(value) => {
            setDate(value?.map((item: any) => item.format('YYYY-MM-DD')));
          }}
          defaultValue={[
            startDate,
            endDate
          ]}
        />
      </Flex>
      <TicketStatistics ticketConstraints={dashboardData.ticketConstraints} />
      <DashboardColumnStatusMontly
        ticketMontlyCharts={dashboardData.ticketMontlyCharts}
      />
      <DashboardColumnStatusDaily
        ticketDailyCharts={dashboardData.ticketDailyCharts}
      />
      <Row gutter={[16, 16]}>
        {roles !== 'USER' && (
          <Col xs={24} lg={12}>
            <DashboardRegion
              ticketRegionCharts={dashboardData.ticketRegionCharts}
            />
          </Col>
        )}
        <Col xs={24} lg={12}>
          <DashboardPie
            ticketStatusPieCharts={dashboardData.ticketStatusPieCharts}
          />
        </Col>
      </Row>
      {roles !== 'USER' && (
        <DashboardBranch ticketBranchCharts={dashboardData.ticketBranchCharts} />
      )}
      <DashboardConstraint ticketConstraintCategoryCharts={dashboardData.ticketConstraintCategoryCharts} />
    </div>
  );
}
