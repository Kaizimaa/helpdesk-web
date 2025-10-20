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
  PaginationProps,
  Skeleton,
  Space,
  Table,
  Typography,
} from 'antd';
import { Cell } from '@/modules/entities/cell';
import { RolesType } from '@/modules/entities/table_roles';
import UseGetRolesList from '@/modules/usecases/roles/use-get-roles-list';
import {
  AddRolesPayload,
  ModifyRolesPayload,
  Roles,
} from '@/modules/domain/helpdesk-domain';
import {
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { BoxShadow, Heading, Spaces } from '@/themes/foundation';
import CustomDialog, { DialogType } from '@/components/dialog';
import UseDeleteRoles from '@/modules/usecases/roles/use-delete-roles';
import RolesAdd from './add';
import RolesEdit from './edit';
import UsePutModifyRoles from '@/modules/usecases/roles/use-patch-modify-roles';
import UsePostAddRoles from '@/modules/usecases/roles/use-post-add-roles';
import { openNotification } from '@/components/notification';

export default function RolesPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<RolesType[]>([]);
  const [columns, setColumns] = useState<ColumnsType<RolesType>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [categories, setCategories] = useState<Roles[]>();
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<RolesType>();
  const [search, setSearch] = useState('');

  const { Search } = Input;
  type SearchProps = GetProps<typeof Input.Search>;

  useEffect(() => {
    setupColumns();
    onGetRolesList();
  }, [search]);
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

  const onGetRolesList = async () => {
    new UseGetRolesList({
      search: search,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response) => {
        setupDataSource(response);
        setLoadState(LoadState.success);
      },
      onError: () => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }
  function setupColumns() {
    const titles = ['No', 'Nama', ''];
    const keys = ['no', 'name', 'key'];
    const columns: ColumnsType<RolesType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index === 2) {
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
  function renderMenu(cell: Roles) {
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
    const payload: AddRolesPayload = {
      name: name,
    };
    new UsePostAddRoles({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsAdd(false);
        onGetRolesList();
        openNotification(response.message);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.message);
          setErrorBody(error);
        }
      },
    }).execute();
  }

  function onEdit(name: string) {
    const payload: ModifyRolesPayload = {
      name: name,
    };
    new UsePutModifyRoles({
      id: record?.key,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsEdit(false);
        onGetRolesList();
        openNotification(response.message);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.message);
          setErrorBody(error);
        }
      },
    }).execute();
  }
  function onDelete() {
    new UseDeleteRoles({
      id: record?.key,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        openNotification(response.message);
        setLoadState(LoadState.success);
        setIsDelete(false);
        onGetRolesList();
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.message);
          setErrorBody(error);
        }
      },
    }).execute();
  }
  function setupDataSource(response: Roles[]) {
    const dataSource = response.map((value, index) => ({
      no: index + 1,
      key: value.id,
      name: value.name,
    }));
    setDataSource(dataSource);
  }
  const showTotal: PaginationProps['showTotal'] = (total) =>
    `Total ${total} item`;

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
          Role Management
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsAdd(!isAdd)}
        >
          Buat Role Baru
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
          pagination={false}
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
      <RolesAdd
        title="Buat Role Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        categories={categories}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
        }}
      />
      <RolesEdit
        title="Ubah Role"
        isModalOpen={isEdit}
        values={record}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(title: string) => {
          onEdit(title);
        }}
      // onPreview={(fileId) => {
      //   onPreview(fileId);
      // }}
      />
    </div>
  );
}
