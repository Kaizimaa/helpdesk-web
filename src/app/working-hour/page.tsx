'use client';
import { useEffect, useState } from 'react';
import LoadState from '@/utils/load_state';
import {
  Button,
  Card,
  Dropdown,
  Flex,
  Skeleton,
  Table,
  Typography,
} from 'antd';
import {
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { BoxShadow, Heading, Spaces } from '@/themes/foundation';
import {
  WorkingHours,
  WorkingHoursPayload,
  WorkingHoursListResponse,
} from '@/modules/domain/helpdesk-domain';
import { openNotification } from '@/components/notification';
import UseGetWorkingHourList from '@/modules/usecases/working-hour/use-get-working-hour-list';
import UsePostAddWorkingHour from '@/modules/usecases/working-hour/use-post-add-working-hour';
import UsePutModifyWorkingHour from '@/modules/usecases/working-hour/use-patch-modify-working-hour';
import WorkingHoursAdd from './add';
import WorkingHoursEdit from './edit';

export default function WorkingHoursPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<WorkingHoursListResponse[]>([]);
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<any>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);

  const columns = [
    {
      title: 'No.',
      dataIndex: 'id',
      key: 'name',
    },
    {
      title: 'Tanggal Awal',
      dataIndex: 'startDate',
      key: 'startDate',
    },
    {
      title: 'Waktu Awal',
      dataIndex: 'startTime',
      key: 'startDate',
    },
    {
      title: 'Tanggal Akhir',
      dataIndex: 'endDate',
      key: 'endDate',
    },
    {
      title: 'Waktu Akhir',
      dataIndex: 'endTime',
      key: 'endTime',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: any) => {
        return (
          <Dropdown
            key='action'
            destroyPopupOnHide={true}
            trigger={['click']}
            dropdownRender={() => {
              return renderMenu(record);
            }}
          >
            <a>
              <MoreOutlined
                style={{ fontSize: '100%', justifyContent: 'center' }}
              />
            </a>
          </Dropdown>
        )
      },
    },
  ]

  const menus = [
    {
      key: 0,
      label: 'Edit',
      render: <EditOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsEdit(!isEdit);
      },
    },
  ];

  const fetchWorkingHoursData = async () => {
    new UseGetWorkingHourList({
      pageable: true,
      page: pageNumber,
      size: pageSize,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        if (response) {
          const data = response.data;
          setDataSource(data);
          setOffset(response.meta.pagination.offset);
          setPageNumber(response.meta.pagination.pageNumber);
          setPageSize(response.meta.pagination.pageSize);
          setTotalElements(response.meta.pagination.totalElements);
          setTotalPages(response.meta.pagination.totalPages);
        }
        setLoadState(LoadState.success);
      },
      onError: () => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }

  function renderMenu(cell: WorkingHours) {
    return (
      <Card hidden={isEdit}
        style={{ boxShadow: BoxShadow.default }}
        styles={{
          body: {
            paddingLeft: Spaces.x16,
            paddingTop: Spaces.x16,
            paddingRight: Spaces.x16,
            paddingBottom: Spaces.x8,
          },
        }}
      >
        {menus.map((item, index) => {
          return (
            <a key={index}>
              <Flex
                style={{ marginBottom: Spaces.x8 }}
                onClick={() => {
                  item.onPress(cell);
                }}
              >
                {item.render}
                <Typography.Text style={{ marginLeft: Spaces.x8 }}>
                  {item.label}
                </Typography.Text>
              </Flex>
            </a>
          );
        })}
      </Card>
    );
  }
  const onAdd = (payload: WorkingHoursPayload) => {
    new UsePostAddWorkingHour({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        fetchWorkingHoursData();
        setLoadState(LoadState.success);
        setIsAdd(false);
        openNotification(response.message);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorBody(error.meta.status);
          setErrorMessage(error.meta.message);
        }
      },
    }).execute();
  }

  const onEdit = (payload: WorkingHoursPayload) => {
    new UsePutModifyWorkingHour({
      id: record?.id,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        fetchWorkingHoursData();
        setLoadState(LoadState.success);
        openNotification(response.message);
        setIsEdit(false);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorBody(error.meta.status);
          setErrorMessage(error.meta.message);
        }
      },
    }).execute();
  }

  useEffect(() => {
    fetchWorkingHoursData();
  }, [pageNumber, pageSize, offset]);

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Managemen Jam Kerja
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsAdd(!isAdd);
          }}
        >
          Set Jam Kerja
        </Button>
      </Flex>
      <Skeleton loading={loadState === LoadState.loading}>
        <Table
          style={{ width: '100%' }}
          dataSource={dataSource}
          columns={columns}
          size="small"
          pagination={{
            position: ['bottomCenter'],
            total: totalElements,
            defaultPageSize: pageSize,
            current: pageNumber + 1,
            onChange: (page, pageSize) => {
              setPageNumber(page - 1);
              setPageSize(pageSize);
            },
          }}
        />
      </Skeleton>
      <WorkingHoursAdd
        title="Set Jam Kerja"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
        }}
      />
      <WorkingHoursEdit
        title="Ubah Jam Kerja"
        isModalOpen={isEdit}
        values={record}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(value) => {
          onEdit(value);
        }}
      />
    </div>
  );
}
