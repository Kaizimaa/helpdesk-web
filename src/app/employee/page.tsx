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
  Tooltip,
  Typography,
} from 'antd';
import { Cell } from '@/modules/entities/cell';
import {
  AddEmployeePayload,
  ModifyEmployeePayload,
  Employee,
} from '@/modules/domain/helpdesk-domain';
import {
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { BoxShadow, Heading, Spaces } from '@/themes/foundation';
import CustomDialog, { DialogType } from '@/components/dialog';
import { EmployeeType } from '@/modules/entities/table_employee';
import UseDeleteEmployee from '@/modules/usecases/employee/use-delete-employee';
import UseGetEmployeeList from '@/modules/usecases/employee/use-get-employee-list';
import UsePutModifyEmployee from '@/modules/usecases/employee/use-patch-modify-employee';
import UsePostAddEmployee from '@/modules/usecases/employee/use-post-add-employee';
import EmployeeAdd from './add';
import EmployeeEdit from './edit';
import UseGetDepartmentsList from '@/modules/usecases/departments/use-get-department-list';
import UseGetBranchsList from '@/modules/usecases/branchs/use-get-branchs-list';
import UseGetRegionsList from '@/modules/usecases/regions/use-get-regions-list';
import { openNotification } from '@/components/notification';

type OptionRule = {
  value: string | number,
  label: string
}

export default function EmployeePage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<EmployeeType[]>([]);
  const [columns, setColumns] = useState<ColumnsType<EmployeeType>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [departments, setDepartments] = useState<any>();
  const [regions, setRegions] = useState<any>();
  const [branchs, setBranchs] = useState<any>();
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<EmployeeType>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);
  const [regionFilter, setRegionFilter] = useState<string | null>(null);
  const [branchFilter, setBranchFilter] = useState<string | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);
  const [departmentOptions, setDepartmentOptions] = useState<SelectProps['options']>([]);
  const [regionOptions, setRegionOptions] = useState<SelectProps['options']>([]);
  const [branchOptions, setBranchOptions] = useState<SelectProps['options']>([]);
  const [showDepartmentFilter, setShowDepartmentFilter] = useState<boolean>(true);
  const [showBranchFilter, setShowBranchFilter] = useState<boolean>(true);
  const [search, setSearch] = useState('');
  const { Search } = Input;

  type SearchProps = GetProps<typeof Input.Search>;

  useEffect(() => {
    setupColumns();
    onGetEmployeeList();
    onGetDepartmentsList();
    onGetRegionsList();
    onGetBranchsList();
  }, [pageNumber, offset, pageSize, departmentFilter, regionFilter, branchFilter, search]);
  const menus = [
    {
      key: 0,
      label: 'Edit',
      render: <EditOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsEdit(!isEdit);
        onGetDepartmentsList();
        onGetRegionsList();
        onGetBranchsList();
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

  const onGetEmployeeList = async () => {
    new UseGetEmployeeList({
      page: pageNumber,
      size: pageSize,
      pageable: true,
      departmentId: departmentFilter,
      region: regionFilter,
      branch: branchFilter,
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
        setupDataSource(response);
        setLoadState(LoadState.success);
      },
      onError: () => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }
  function setupColumns() {
    const titles = [
      'No',
      'NIP',
      'Nama',
      'No Telepon',
      'Departemen',
      'Area',
      'Cabang',
      '',
    ];
    const keys = [
      'no',
      'nip',
      'name',
      'phone',
      'department',
      'region',
      'branch',
      'key',
      'departmentId',
      'regionId',
      'branchId',
    ];
    const columns: ColumnsType<EmployeeType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index === 7) {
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
  function renderMenu(cell: Employee) {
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
  function onAdd(payload: AddEmployeePayload) {
    new UsePostAddEmployee({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsAdd(false);
        onGetEmployeeList();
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

  function onEdit(val: any) {
    const payload: ModifyEmployeePayload = {
      name: val.name,
      phone: val.phone,
      departmentId: val.department,
      regionId: val.region,
      branchId: val.branch,
    };
    new UsePutModifyEmployee({
      id: record?.nip,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsEdit(false);
        onGetEmployeeList();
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
    new UseDeleteEmployee({
      id: record?.nip,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsDelete(false);
        openNotification(response.message);
        onGetEmployeeList();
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
  function setupDataSource(response: Employee[]) {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      nip: value.nip,
      name: value.name,
      phone: value.phone,
      department: value.department?.name,
      departmentId: value.department?.id,
      branch: value.branch?.name,
      branchId: value.branch?.id,
      region: value.region?.name,
      regionId: value.region?.id,
    }));
    setDataSource(dataSource);
  }

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearch(value);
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

  const onClickReset = () => {
    setSearch('');
    setDepartmentFilter(null);
    setRegionFilter(null);
    setBranchFilter(null);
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
          Karyawan Manajemen
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsAdd(!isAdd);
            onGetDepartmentsList();
            onGetRegionsList();
            onGetBranchsList();
          }}
        >
          Buat Karyawan Baru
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
            showTotal: (total) => `Total ${total} Karyawan`,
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
      <EmployeeAdd
        title="Buat Karyawan Baru"
        isModalOpen={isAdd}
        department={departments}
        branch={branchs}
        region={regions}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsAdd(false)}
        onSave={(val) => {
          onAdd(val);
        }}
      />
      <EmployeeEdit
        title="Ubah Karyawan"
        isModalOpen={isEdit}
        department={departments}
        branch={branchs}
        region={regions}
        values={record}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(title: string) => {
          onEdit(title);
        }}
      />
    </div>
  );
}
