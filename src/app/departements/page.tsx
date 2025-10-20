'use client';
import { ColumnsType } from 'antd/es/table';
import { useEffect, useState } from 'react';
import LoadState from '@/utils/load_state';
import {
  Button,
  Card,
  Dropdown,
  Flex,
  GetProps,
  Input,
  Skeleton,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { Cell } from '@/modules/entities/cell';
import {
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { BoxShadow, Heading, Spaces } from '@/themes/foundation';
import CustomDialog, { DialogType } from '@/components/dialog';
import { DepartmentsType } from '@/modules/entities/table_departments';
import {
  AddDepartmentsPayload,
  Departments,
  ModifyDepartmentsPayload,
} from '@/modules/domain/helpdesk-domain';
import UseGetDepartmentsList from '@/modules/usecases/departments/use-get-department-list';
import UsePutModifyDepartments from '@/modules/usecases/departments/use-patch-modify-departments';
import UseDeleteDepartments from '@/modules/usecases/departments/use-delete-departments';
import DepartmentsAdd from './add';
import DepartmentsEdit from './edit';
import { openNotification } from '@/components/notification';
import UsePostAddDepartments from '@/modules/usecases/departments/use-post-add-departments';

export default function DepartemenPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<DepartmentsType[]>([]);
  const [columns, setColumns] = useState<ColumnsType<DepartmentsType>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<DepartmentsType>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);
  const [search, setSearch] = useState('');

  const { Search } = Input;
  type SearchProps = GetProps<typeof Input.Search>;

  useEffect(() => {
    setupColumns();
    onGetDepartmentsList();
  }, [pageNumber, pageSize, offset, search]);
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
    {
      key: 0,
      label: 'Hapus',
      render: <DeleteOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsDelete(!isDelete);
      },
    },
  ];

  function onGetDepartmentsList() {
    new UseGetDepartmentsList({
      page: pageNumber,
      size: pageSize,
      pageable: true,
      search: search,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        if (response) {
          const data = response.data;
          setupDataSource(data);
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
  function setupColumns() {
    const titles = ['No', 'Nama', 'Status', ''];
    const keys = ['no', 'name', 'actived', 'key'];
    const columns: ColumnsType<DepartmentsType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index === 2) {
        const render = (_: any, cell: any) => {
          return (
            <Tag color={cell.actived ? 'green' : 'red'}>
              {cell.actived ? 'AKTIF' : 'TIDAK AKTIF'}
            </Tag>
          );
        }
        item.render = render;
      }
      if (index === 3) {
        const render = (_: any, cell: any) => {
          return (
            <Dropdown
              key={index}
              destroyPopupOnHide={true}
              trigger={['click']}
              dropdownRender={() => {
                return renderMenu(cell);
              }}
            >
              <a>
                <MoreOutlined
                  style={{ fontSize: '100%', justifyContent: 'center' }}
                />
              </a>
            </Dropdown>
          );
        };
        item.render = render;
      }
      columns.push(item);
    });

    setColumns(columns);
  }
  function renderMenu(cell: Departments) {
    return (
      <Card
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
  function onAdd(name: string) {
    const payload: AddDepartmentsPayload = {
      name: name,
    };
    new UsePostAddDepartments({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        openNotification(response.message);
        setLoadState(LoadState.success);
        setIsAdd(false);
        onGetDepartmentsList();
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.message);
          setErrorBody('Gagal');
        }
      },
    }).execute();
  }

  function onEdit(payload: ModifyDepartmentsPayload) {
    new UsePutModifyDepartments({
      id: record?.key,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        openNotification(response.message);
        setLoadState(LoadState.success);
        setIsEdit(false);
        onGetDepartmentsList();
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.message);
          setErrorBody('Gagal');
        }
      },
    }).execute();
  }
  function onDelete() {
    new UseDeleteDepartments({
      id: record?.key,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        openNotification(response.message);
        setLoadState(LoadState.success);
        setIsDelete(false);
        onGetDepartmentsList();
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.message);
          setErrorBody('Gagal');
        }
      },
    }).execute();
  }
  function setupDataSource(response: Departments[]) {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      name: value.name,
      actived: value.actived,
    }));
    setDataSource(dataSource);
  }

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearch(value);
  }

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Departemen Management
        </Typography.Title>
        {/* <Search
          size="large"
          placeholder="Cari Pengajuan"
          onSearch={onSearch}
          enterButton
        /> */}
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsAdd(!isAdd)}
        >
          Buat Departemen Baru
        </Button>
      </Flex>
      <Flex align='flex-start' justify='flex-end' style={{ marginBottom: Spaces.x16 }}>
        <Space>
          <Search
            placeholder="Input search text"
            onSearch={onSearch}
            style={{ width: 300 }}
            allowClear />
        </Space>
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
            showTotal: (total) => `Total ${total} Departemen`,
            onChange: (page, pageSize) => {
              setPageNumber(page - 1);
              setPageSize(pageSize);
            },
          }}
        />
      </Skeleton>
      <CustomDialog
        isModalOpen={isDelete}
        isLoading={loadState === LoadState.loading}
        type={DialogType.error}
        title="Hapus Data?"
        message="Apakah kamu yakin akan menghapus data ini?"
        defaultText="Batalkan"
        primaryText="Ya, Hapus"
        onDefaultAction={() => setIsDelete(!isDelete)}
        onPrimaryAction={() => onDelete()}
      />
      <DepartmentsAdd
        title="Buat Departemen Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
        }}
      />
      <DepartmentsEdit
        title="Ubah Departemen"
        isModalOpen={isEdit}
        values={record}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(title) => {
          onEdit(title);
        }}
      />
      <CustomDialog
        type={DialogType.error}
        isModalOpen={loadState === LoadState.error}
        title={errorBody}
        message={errorMessage}
        onClose={() => setLoadState(LoadState.idle)}
      />
    </div>
  );
}
