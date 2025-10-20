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
  AddTargetCompletionPayload,
  TargetCompletion,
  ModifyTargetCompletionPayload,
} from '@/modules/domain/helpdesk-domain';
import { CompletionType } from '@/modules/entities/table_target_completion';
import UseDeleteTargetCompletion from '@/modules/usecases/target-completion/use-delete-target-completion';
import UseGetTargetCompletionList from '@/modules/usecases/target-completion/use-get-target-completion-list';
import UsePutModifyTargetCompletion from '@/modules/usecases/target-completion/use-patch-modify-target-completion';
import UsePostAddTargetCompletion from '@/modules/usecases/target-completion/use-post-add-target-completion';
import TargetCompletionAdd from './add';
import TargetCompletionEdit from './edit';
import { openNotification } from '@/components/notification';

export default function TargetCompletionPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<TargetCompletion[]>([]);
  const [columns, setColumns] = useState<ColumnsType<any>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<CompletionType>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);

  useEffect(() => {
    setupColumns();
    onGetTargetCompletionList();
  }, [pageNumber, pageSize, offset]);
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

  function onGetTargetCompletionList() {
    new UseGetTargetCompletionList({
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
    const titles = ['No', 'Nama', 'Nilai', 'Jenis Waktu', ''];
    const keys = ['no', 'name', 'value', 'time', 'key'];
    const columns: ColumnsType<CompletionType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index === 4) {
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
  function renderMenu(cell: TargetCompletion) {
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
    const payload: AddTargetCompletionPayload = {
      name: val.name,
      value: val.value,
      timeInterval: val.timeInterval,
    };
    new UsePostAddTargetCompletion({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsAdd(false);
        onGetTargetCompletionList();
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
    const payload: ModifyTargetCompletionPayload = {
      name: val.name,
      value: val.value,
      timeInterval: val.time,
    };
    new UsePutModifyTargetCompletion({
      id: record?.key,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsEdit(false);
        onGetTargetCompletionList();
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
    new UseDeleteTargetCompletion({
      id: record?.key,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsDelete(false);
        onGetTargetCompletionList();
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
  function setupDataSource(response: TargetCompletion[]) {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      name: value.name,
      value: value.value,
      time: value.timeInterval,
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
          Target Waktu Managemen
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
          Buat Target Waktu Baru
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
            showTotal: (total) => `Total ${total} Target Waktu`,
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
      <TargetCompletionAdd
        title="Buat Target Waktu Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsAdd(false)}
        onSave={(val: any) => {
          onAdd(val);
        }}
      />
      <TargetCompletionEdit
        title="Ubah Target Waktu"
        isModalOpen={isEdit}
        values={record}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(title: any) => {
          onEdit(title);
        }}
      />
    </div>
  );
}
