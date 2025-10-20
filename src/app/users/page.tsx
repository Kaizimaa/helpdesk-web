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
  Select,
  SelectProps,
  Skeleton,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { Cell } from '@/modules/entities/cell';
import {
  AddUsersPayload,
  ModifyUsersPayload,
  Users,
} from '@/modules/domain/helpdesk-domain';
import UseGetUsersList from '@/modules/usecases/users/use-get-users-list';
import {
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { BoxShadow, CornerRadius, Heading, Spaces } from '@/themes/foundation';
import CustomDialog, { DialogType } from '@/components/dialog';
import UsersEdit from './edit';
import UsersAdd from './add';
import UsePutModifyUsers from '@/modules/usecases/users/use-patch-modify-users';
import UsePostAddUsers from '@/modules/usecases/users/use-post-add-users';
import UseDeleteUsers from '@/modules/usecases/users/use-delete-users';
import UseGetBranchsList from '@/modules/usecases/branchs/use-get-branchs-list';
import UseGetDepartmentsList from '@/modules/usecases/departments/use-get-department-list';
import UseGetRegionsList from '@/modules/usecases/regions/use-get-regions-list';
import UseGetRolesList from '@/modules/usecases/roles/use-get-roles-list';
import { openNotification } from '@/components/notification';
import UsePutApprovalUsers from '@/modules/usecases/users/use-patch-approval-users';
import UsersApprove from './approve';

type OptionRule = {
  value: string | number,
  label: string
}

export default function UsersPage() {
  const [record, setRecord] = useState<any>();
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<any[]>([]);
  const [columns, setColumns] = useState<ColumnsType<Users>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [isApprove, setIsApprove] = useState(false);
  const [departments, setDepartments] = useState<any[]>([]);
  const [branchs, setBranchs] = useState<any[]>([]);
  const [regions, setRegions] = useState<any[]>([]);
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);
  const [roles, setRoles] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('Gagal');
  const [dateFilter, setDateFilter] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<string | null>(null);
  const [branchFilter, setBranchFilter] = useState<string | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<string | null>(null);
  const [departmentOptions, setDepartmentOptions] = useState<SelectProps['options']>([]);
  const [regionOptions, setRegionOptions] = useState<SelectProps['options']>([]);
  const [branchOptions, setBranchOptions] = useState<SelectProps['options']>([]);
  const [roleOptions, setRoleOptions] = useState<SelectProps['options']>([]);
  const [showDepartmentFilter, setShowDepartmentFilter] = useState<boolean>(true);
  const [showBranchFilter, setShowBranchFilter] = useState<boolean>(true);
  const [search, setSearch] = useState('');
  const { Search } = Input;

  type SearchProps = GetProps<typeof Input.Search>;

  useEffect(() => {
    setupColumns();
    onGetUsersList();
    onGetDepartmentsList();
    onGetRegionsList();
    onGetBranchsList();
    onGetRolesList();
  }, [pageNumber, pageSize, offset, search, departmentFilter, regionFilter, branchFilter, roleFilter]);

  const menus = [
    {
      key: 0,
      label: 'Approval',
      render: <CheckCircleOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsApprove(!isApprove);
        onGetRolesList();
        onGetDepartmentsList();
        onGetBranchsList();
        onGetRegionsList();
      },
    },
    {
      key: 1,
      label: 'Edit',
      render: <EditOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsEdit(!isEdit);
        onGetRolesList();
        onGetDepartmentsList();
        onGetBranchsList();
        onGetRegionsList();
      },
    },
    {
      key: 2,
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
      onStart: () => { },
      onSuccess: (response) => {
        setRoles(response);

        if (response) {
          const options = response.map((role: any): OptionRule => ({
            value: role.id,
            label: role.name,
          }));
          setRoleOptions(options);
        }
      },
      onError: () => { },
    }).execute();
  }
  const onGetDepartmentsList = async () => {
    new UseGetDepartmentsList({
      isActived: true,
      onStart: () => { },
      onSuccess: (response: any) => {
        setDepartments(response.data);

        if (response.data) {
          const options = response.data.map((department: { id: number; name: string }): OptionRule => ({
            value: department.id,
            label: department.name,
          }));
          setDepartmentOptions(options);
        }
      },
      onError: () => { },
    }).execute();
  }
  const onGetBranchsList = async () => {
    new UseGetBranchsList({
      pageable: false,
      isActived: true,
      onStart: () => { },
      onSuccess: (response: any) => {
        setBranchs(response.data);

        if (response.data) {
          const options = response.data.map((branch: { id: number; name: string }): OptionRule => ({
            value: branch.id,
            label: branch.name,
          }));
          setBranchOptions(options);
        }
      },
      onError: () => { },
    }).execute();
  }
  const onGetRegionsList = async () => {
    new UseGetRegionsList({
      pageable: false,
      isActived: true,
      onStart: () => { },
      onSuccess: (response: any) => {
        setRegions(response.data);
        if (response.data) {
          const options = response.data.map((region: { id: number; name: string }): OptionRule => ({
            value: region.id,
            label: region.name,
          }));
          setRegionOptions(options);
        }
      },
      onError: () => { },
    }).execute();
  }

  const onGetUsersList = async () => {
    new UseGetUsersList({
      page: pageNumber,
      size: pageSize,
      pageable: true,
      departmentId: departmentFilter,
      region: regionFilter,
      branch: branchFilter,
      roleId: roleFilter,
      search: search,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setupDataSource(response.data);
        setOffset(response.meta.pagination.offset);
        setPageNumber(response.meta.pagination.pageNumber);
        setPageSize(response.meta.pagination.pageSize);
        setTotalElements(response.meta.pagination.totalElements);
        setTotalPages(response.meta.pagination.totalPages);
        setLoadState(LoadState.success);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }
  function setupColumns() {
    const titles = [
      'No',
      'NIP',
      'Nama',
      'No Hp',
      'Email',
      'Role',
      'Department',
      'Area',
      'Cabang',
      '',
    ];
    const keys = [
      'no',
      'nip',
      'name',
      'phone',
      'email',
      'role',
      'department',
      'region',
      'branch',
      'key',
      'regionId',
      'departmentId',
      'branchId',
      'roleId',
      'isActive',
      'isApprove',
      'isDelete',
    ];
    const columns: ColumnsType<Users> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index === 9) {
        const render = (_: any, cell: any) => {
          let backgroundColor = cell.isDelete
            ? 'gray'
            : cell.isApprove === false
              ? 'yellow'
              : cell.isActive
                ? 'green'
                : 'red';

          let title = cell.isDelete
            ? 'Dihapus'
            : cell.isApprove === false
              ? 'Belum Disetujui'
              : cell.isActive
                ? 'Aktif'
                : 'Tidak Aktif';
          return (
            <>
              <Space>
                <Tooltip title={title}>
                  <div
                    style={{
                      backgroundColor: backgroundColor ?? undefined,
                      width: Spaces.x8,
                      height: Spaces.x20,
                      borderRadius: CornerRadius.cornerRadius5,
                    }}
                  />
                </Tooltip>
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
              </Space>
            </>
          );
        };
        item.render = render;
      }
      columns.push(item);
    });

    setColumns(columns);
  }
  function renderMenu(cell: Users) {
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
          if (item.label === 'Approval' && cell.isApprove) return null;
          if (item.label === 'Hapus' && cell.isDelete) return null;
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
  function onAdd(val: any) {
    const payload: AddUsersPayload = {
      name: val.name,
      email: val.email,
      password: val.password,
      nip: val.nip,
      roleId: val.role,
      phone: val.phone,
    };

    if (val.department) {
      payload.departmentId = val.department;
    }

    if (val.region) {
      payload.regionId = val.region;
    }

    if (val.branch) {
      payload.branchId = val.branch;
    }

    new UsePostAddUsers({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsAdd(false);
        onGetUsersList();
        openNotification(response.message);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        setErrorMessage(error?.meta?.message);
        setErrorBody(error?.data?.error);
      },
    }).execute();
  }

  function onEdit(val: any) {
    const payload: ModifyUsersPayload = {
      name: val.name,
      email: val.email,
      password: val.password ? val.password : '',
      nip: val.nip,
      roleId: val.role,
      departmentId: val.department ?? null,
      regionId: val.region ?? null,
      phone: val.phone,
      branchId: val.branch ?? null,
      active: val.isActive,
      delete: val.isDeleted,
    };
    new UsePutModifyUsers({
      id: record?.nip,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsEdit(false);
        onGetUsersList();
        openNotification(response.message);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error?.meta?.message);
          setErrorBody(error?.data?.error);
        }
      },
    }).execute();
  }
  function onApproval(val: any) {
    const payload: ModifyUsersPayload = {
      roleId: val.role,
      departmentId: val.department,
      regionId: val.region,
      branchId: val.branch,
    };
    new UsePutApprovalUsers({
      nip: record?.nip,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsApprove(false);
        onGetUsersList();
        openNotification(response.message);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error?.meta?.message);
          setErrorBody(error?.data?.error);
        }
      },
    }).execute();
  }
  function onDelete() {
    new UseDeleteUsers({
      id: record?.nip,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsDelete(false);
        onGetUsersList();
        openNotification(response.message);
      },
      onError: (error: any) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error?.meta?.message);
          setErrorBody(error?.data?.error);
        }
      },
    }).execute();
  }
  function setupDataSource(response: Users[]) {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      nip: value.nip,
      name: value.name,
      email: value.email,
      role: value.role?.name,
      phone: value.phone,
      roleId: value.role?.id,
      department: value.organize?.department?.name,
      departmentId: value.organize?.department?.id,
      isApprove: value.isApprove,
      isDelete: value.isDelete,
      isActive: value.isActive,
      branch: value.organize?.branch?.name,
      branchId: value.organize?.branch?.id,
      region: value.organize?.region?.name,
      regionId: value.organize?.region?.id,
    }));
    setDataSource(dataSource);
  }

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearch(value);
  }

  const onChangeDateFilter = (value: any) => {
    setDateFilter(value);
  }

  const onChangeDepartmentFilter = async (value: any) => {

    setRegionFilter(null);
    setBranchFilter(null);

    setDepartmentFilter(value)
    if (value) {
      setShowDepartmentFilter(true);
      setShowBranchFilter(false);
    } else {
      setShowDepartmentFilter(true);
      setShowBranchFilter(true);
    }
  }

  const onChangeRegionFilter = async (value: any) => {
    setDepartmentFilter(null);
    setRegionFilter(value);

    if (value || branchFilter) {
      setShowDepartmentFilter(false);
      setShowBranchFilter(true);
    } else {
      setShowDepartmentFilter(true);
      setShowBranchFilter(true);
    }
  }

  const onChangeBranchFilter = async (value: any) => {
    setDepartmentFilter(null);
    setBranchFilter(value);

    if (value || regionFilter) {
      setShowDepartmentFilter(false);
      setShowBranchFilter(true);
    } else {
      setShowDepartmentFilter(true);
      setShowBranchFilter(true);
    }
  }

  const onChangeRoleFilter = (value: any) => {
    setRoleFilter(value);
  }

  const onClickReset = () => {
    setDateFilter(null);
    setSearch('');
    setDepartmentFilter(null);
    setRegionFilter(null);
    setBranchFilter(null);
    setRoleFilter(null);
    setShowDepartmentFilter(true);
    setShowBranchFilter(true);
  }

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Users Management
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsAdd(!isAdd);
            onGetRolesList();
            onGetDepartmentsList();
            onGetBranchsList();
            onGetRegionsList();
          }}
        >
          Buat User Baru
        </Button>
      </Flex>
      <Flex align='flex-start' justify='space-between' style={{ marginBottom: Spaces.x16 }}>
        <Space>
          <Select
            showSearch
            placeholder="Pilih Department"
            optionFilterProp="label"
            value={departmentFilter}
            onChange={onChangeDepartmentFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 200 }}
            options={departmentOptions}
            disabled={!showDepartmentFilter}
            allowClear />
          <Select
            showSearch
            placeholder="Pilih Region"
            optionFilterProp="label"
            value={regionFilter}
            onChange={onChangeRegionFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 150 }}
            options={regionOptions}
            disabled={!showBranchFilter}
            allowClear />
          <Select
            showSearch
            placeholder="Pilih Cabang"
            optionFilterProp="label"
            value={branchFilter}
            onChange={onChangeBranchFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 200 }}
            options={branchOptions}
            disabled={!showBranchFilter}
            allowClear />
          <Select
            showSearch
            placeholder="Pilih Role"
            optionFilterProp="label"
            value={roleFilter}
            onChange={onChangeRoleFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 150 }}
            options={roleOptions}
            allowClear
          />
        </Space>
        <Space>
          <Search
            placeholder="Input NIP"
            onSearch={onSearch}
            style={{ width: 300 }}
            allowClear />
          <Tooltip title="Reset Filter" autoAdjustOverflow>
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={onClickReset}
            />
          </Tooltip>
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
            showTotal: (total) => `Total ${total} User`,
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
      <UsersAdd
        title="Buat User Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        departments={departments}
        branchs={branchs}
        regions={regions}
        roles={roles}
        onCancel={() => setIsAdd(false)}
        onSave={(val) => {
          onAdd(val);
        }}
      />
      <UsersEdit
        title="Ubah User"
        isModalOpen={isEdit}
        values={record}
        departments={departments}
        branchs={branchs}
        regions={regions}
        roles={roles}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(data) => {
          onEdit(data);
        }}
      />
      <CustomDialog
        type={DialogType.error}
        isModalOpen={loadState === LoadState.error}
        title={errorBody}
        message={errorMessage}
        onClose={() => setLoadState(LoadState.idle)}
      />
      <UsersApprove
        title="Approval User"
        isModalOpen={isApprove}
        isLoading={loadState === LoadState.loading}
        departments={departments}
        branchs={branchs}
        regions={regions}
        roles={roles}
        onCancel={() => setIsApprove(false)}
        onSave={(val) => {
          onApproval(val);
        }}
      />
    </div>
  );
}
