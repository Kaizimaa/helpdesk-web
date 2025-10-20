'use client';
import { ColumnsType } from 'antd/es/table';
import { act, useEffect, useState } from 'react';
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
import { Regions, RegionsPayload, RegionsResponse } from '@/modules/domain/helpdesk-domain';
import { RegionsType } from '@/modules/entities/table_regions';
import UseGetRegionsList from '@/modules/usecases/regions/use-get-regions-list';
import RegionsAdd from './add';
import RegionsEdit from './edit';
import UseDeleteRegions from '@/modules/usecases/regions/use-delete-regions';
import UsePutModifyRegions from '@/modules/usecases/regions/use-patch-modify-regions';
import UsePostAddRegions from '@/modules/usecases/regions/use-post-add-regions';
import { openNotification } from '@/components/notification';

export default function AreaPage() {

  const { Search } = Input;
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<RegionsType[]>([]);
  const [columns, setColumns] = useState<ColumnsType<RegionsType>>();
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<RegionsType>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);
  const [search, setSearch] = useState('');

  type SearchProps = GetProps<typeof Input.Search>;

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearch(value);
  }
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
  const onGetRegionsList = async () => {
    new UseGetRegionsList({
      pageable: true,
      page: pageNumber,
      size: pageSize,
      search: search,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response) => {
        const meta = response.meta;
        const data = response.data;

        setupDataSource(data);
        setOffset(meta?.pagination?.offset);
        setPageNumber(meta?.pagination?.pageNumber);
        setPageSize(meta?.pagination?.pageSize);
        setTotalElements(meta?.pagination?.totalElements);
        setTotalPages(meta?.pagination?.totalPages);
        setLoadState(LoadState.success);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          setErrorMessage(error.meta.status);
          setErrorBody(error.meta.message);
        }
      },
    }).execute();
  }
  const setupColumns = () => {
    const titles = ['No', 'Nama', 'Status', ''];
    const keys = ['no', 'name', 'activated', 'key'];
    const columns: ColumnsType<RegionsType> = [];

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
  const setupDataSource = (response: Regions[]) => {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      name: value.name,
      actived: value.actived,
      deleted: value.deleted,
    }));
    setDataSource(dataSource);
  }
  const renderMenu = (cell: Regions) => {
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
  const onAdd = (name: string) => {
    const payload: RegionsPayload = {
      name: name,
    };
    new UsePostAddRegions({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response) => {
        setIsAdd(false);
        onGetRegionsList();
        openNotification(response.meta.message);
        setLoadState(LoadState.success);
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
  const onEdit = (payload: RegionsPayload) => {
    new UsePutModifyRegions({
      id: record?.key,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response) => {
        setLoadState(LoadState.success);
        setIsEdit(false);
        openNotification(response.meta.message);
        onGetRegionsList();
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
  const onDelete = () => {
    new UseDeleteRegions({
      id: record?.key,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response) => {
        setLoadState(LoadState.success);
        setIsDelete(false);
        onGetRegionsList();
        openNotification(response.meta.message);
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
    setupColumns();
    onGetRegionsList();
  }, [pageNumber, pageSize, offset, search]);

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Area Management
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsAdd(!isAdd)}
        >
          Buat Area Baru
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
            showTotal: (total) => `Total ${total} Area`,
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
      <RegionsAdd
        title="Buat Area Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
        }}
      />
      <RegionsEdit
        title="Ubah Area"
        isModalOpen={isEdit}
        values={record}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsEdit(false)}
        onSave={(values: RegionsPayload) => {
          onEdit(values);
        }}
      />
      <CustomDialog
        isModalOpen={loadState === LoadState.error}
        title={errorMessage}
        message={errorBody}
        onClose={() => setLoadState(LoadState.idle)}
      />
    </div>
  );
}
