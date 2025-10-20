'use client';
import { ColumnsType } from 'antd/es/table';
import { useEffect, useState } from 'react';
import LoadState from '@/utils/load_state';
import {
  Button,
  Card,
  Dropdown,
  Flex,
  Skeleton,
  Table,
  Tag,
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
import {
  AddConstraintCategoryPayload,
  ConstraintCategory,
  ModifyConstraintCategoryPayload,
} from '@/modules/domain/helpdesk-domain';
import { CategoryType } from '@/modules/entities/table_category';
import UseDeleteConstraintCategory from '@/modules/usecases/constraint-category/use-delete-constraint-category';
import UseGetConstraintCategoryList from '@/modules/usecases/constraint-category/use-get-constraint-category-list';
import UsePutModifyConstraintCategory from '@/modules/usecases/constraint-category/use-patch-modify-departments';
import UsePostAddConstraintCategory from '@/modules/usecases/constraint-category/use-post-add-departments';
import ConstraintCategoryAdd from './add';
import ConstraintCategoryEdit from './edit';
import { openNotification } from '@/components/notification';
import UseGetDepartmentsList from '@/modules/usecases/departments/use-get-department-list';
import UseGetTargetCompletionList from '@/modules/usecases/target-completion/use-get-target-completion-list';
import { getPriorityTicket } from '@/utils/constant';
import { decode, JwtPayload } from 'jsonwebtoken';
import { AUTH_TOKEN } from '@/constant/constant';
import { getCookie } from 'cookies-next';

export default function ConstraintCategoryPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<any[]>([]);
  const [columns, setColumns] = useState<ColumnsType<any>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [departments, setDepartments] = useState<any>();
  const [target, setTarget] = useState<any>();
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<any>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);
  const [departmentId, setDepartmentId] = useState<any>();
  const [roles, setRoles] = useState<string>('');

  useEffect(() => {
    setupColumns();
    onGetConstraintCategoryList();
    getInfo();
  }, [pageNumber, pageSize, offset, departmentId, roles]);

  function getInfo() {
    const token = getCookie(AUTH_TOKEN);
    if (token) {
      const decodeToken = decode(token) as JwtPayload;
      const departments = decodeToken?.user?.organize?.department?.id;
      setDepartmentId(departments);
      const roles = decodeToken?.user?.role?.name;
      setRoles(roles);
    }
  }
  const menus = [
    {
      key: 0,
      label: 'Edit',
      render: <EditOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsEdit(!isEdit);
        onGetDepartmentsList();
        onGetTargetCompletionList();
      },
    },
    {
      key: 0,
      label: 'Hapus',
      render: <DeleteOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsDelete(!isDelete);
        onGetDepartmentsList();
        onGetTargetCompletionList();
      },
    },
  ];
  function onGetDepartmentsList() {
    new UseGetDepartmentsList({
      departmentId: departmentId,
      onStart: () => {},
      onSuccess: (response: any) => {
        setDepartments(response.data);
      },
      onError: () => {},
    }).execute();
  }
  function onGetTargetCompletionList() {
    new UseGetTargetCompletionList({
      onStart: () => {},
      onSuccess: (response: any) => {
        setTarget(response.data);
      },
      onError: () => {},
    }).execute();
  }
  function onGetConstraintCategoryList() {
    new UseGetConstraintCategoryList({
      page: pageNumber,
      size: pageSize,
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
    const titles = [
      'No',
      'Kategori Kendala',
      'Departemen',
      'Waktu',
      'Prioritas',
      '',
    ];
    const keys = [
      'no',
      'name',
      'department',
      'target',
      'priority',
      'key',
      'departmentId',
      'targetId',
    ];
    const columns: ColumnsType<CategoryType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index === 4) {
        const render = (_: any, cell: any) => {
          const color = getPriorityTicket(cell.priority);
          return <Tag color={color}>{cell.priority}</Tag>;
        };
        item.render = render;
      }
      if (index === 5) {
        const render = (_: any, cell: any) => {
          if (cell.departmentId === departmentId || roles === 'SUPERADMIN') {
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
          } else {
            return null;
          }
        };
        item.render = render;
      }
      columns.push(item);
    });

    setColumns(columns);
  }
  function renderMenu(cell: ConstraintCategory) {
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
  function onAdd(val: any) {
    const payload: AddConstraintCategoryPayload = {
      name: val.name,
      departmentId: val.department,
      targetCompletionId: val.target,
      priority: val.priority,
    };
    new UsePostAddConstraintCategory({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsAdd(false);
        openNotification(response.message);

        onGetConstraintCategoryList();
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
    const payload: ModifyConstraintCategoryPayload = {
      name: val.name,
      departmentId: val.department,
      priority: val.priority,
      targetCompletionId: val.target,
    };
    new UsePutModifyConstraintCategory({
      id: record?.key,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsEdit(false);
        onGetConstraintCategoryList();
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
    new UseDeleteConstraintCategory({
      id: record?.key,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsDelete(false);
        onGetConstraintCategoryList();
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
  function setupDataSource(response: ConstraintCategory[]) {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      name: value.name,
      priority: value.priority,
      department: value.departmentId?.name,
      departmentId: value.departmentId?.id,
      targetId: value.targetCompletionId?.id,
      target: value.targetCompletionId?.name,
    }));
    setDataSource(dataSource);
  }

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Kategori Kendala Management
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
          onClick={() => {
            setIsAdd(!isAdd);
            onGetDepartmentsList();
            onGetTargetCompletionList();
          }}
        >
          Buat Kategori Kendala Baru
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
            showTotal: (total) => `Total ${total} Kategori`,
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
      <ConstraintCategoryAdd
        target={target}
        departments={departments}
        title="Buat ConstraintCategory Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
        }}
      />
      <ConstraintCategoryEdit
        title="Ubah ConstraintCategory"
        isModalOpen={isEdit}
        department={departments}
        values={record}
        target={target}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(val: string) => {
          onEdit(val);
        }}
      />
    </div>
  );
}
