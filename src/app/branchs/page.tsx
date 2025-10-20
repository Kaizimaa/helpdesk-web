'use client';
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
  Typography,
} from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { BoxShadow, Heading, Spaces } from '@/themes/foundation';
import CustomDialog, { DialogType } from '@/components/dialog';
import {
  Branchs,
  BranchsPayload,
  BranchsResponse,
  Regions,
  RegionsResponse,
} from '@/modules/domain/helpdesk-domain';
import UseGetBranchsList from '@/modules/usecases/branchs/use-get-branchs-list';
import UsePutModifyBranchs from '@/modules/usecases/branchs/use-patch-modify-branchs';
import UsePostAddBranchs from '@/modules/usecases/branchs/use-post-add-branchs';
import BranchsAdd from './add';
import BranchsEdit from './edit';
import UseDeleteBranchs from '@/modules/usecases/branchs/use-delete-branchs';
import UseGetRegionsList from '@/modules/usecases/regions/use-get-regions-list';
import { openNotification } from '@/components/notification';
import { title } from 'process';

type OptionRule = {
  value: string | number,
  label: string
}


export default function BranchsPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [fatching, setFetching] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<BranchsResponse[]>([]);
  const [isAdd, setIsAdd] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<any>();
  const [pageNumber, setPageNumber] = useState<any>(0);
  const [pageSize, setPageSize] = useState<any>(10);
  const [totalPages, setTotalPages] = useState<any>(1);
  const [totalElements, setTotalElements] = useState<any>(0);
  const [offset, setOffset] = useState<any>(0);
  const [regionFilter, setRegionFilter] = useState<number | null>(null);
  const [regionOptions, setRegionOptions] = useState<SelectProps['options']>([]);
  const [search, setSearch] = useState('');

  const { Search } = Input;
  type SearchProps = GetProps<typeof Input.Search>;

  const columns = [
    {
      title: 'No.',
      dataIndex: 'id',
      key: 'name',
    },
    {
      title: 'Cabang',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Area',
      dataIndex: ['region', 'name'],
      key: 'age',
    },
    {
      title: 'Status',
      dataIndex: 'actived',
      key: 'actived',
      render: (_: any, record: any) => {
        return (
          <Tag color={record.actived ? 'green' : 'red'}>
            {record.actived ? 'AKTIF' : 'TIDAK AKTIF'}
          </Tag>
        )
      }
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


  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const menus = [
    {
      key: 0,
      label: 'Edit',
      render: <EditOutlined />,
      onPress: (cell: any) => {
        setRecord(cell);
        setIsEdit(!isEdit);
        fetchRegionData();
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

  const fetchBranchData = async () => {
    new UseGetBranchsList({
      pageable: true,
      page: pageNumber,
      size: pageSize,
      regionId: regionFilter,
      search: search,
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
  const fetchRegionData = async () => {
    new UseGetRegionsList({
      pageable: false,
      isActived: true,
      onStart: () => {
        setFetching(LoadState.loading);
      },
      onSuccess: (response: RegionsResponse) => {

        const options = response.data.map((region: Regions): OptionRule => ({
          value: region.id,
          label: region.name,
        }));

        setRegionOptions(options);
        setFetching(LoadState.success);
      },
      onError: () => {
        setFetching(LoadState.error);
      },
    }).execute();
  }

  function renderMenu(cell: Branchs) {
    return (
      <Card hidden={isEdit || isDelete}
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
  const onAdd = (val: BranchsPayload) => {
    const payload: BranchsPayload = {
      name: val.name,
      regionId: val.regionId,
    };
    new UsePostAddBranchs({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        fetchBranchData();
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

  const onEdit = (payload: BranchsPayload) => {
    new UsePutModifyBranchs({
      id: record?.id,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        fetchBranchData();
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
  const onDelete = () => {
    new UseDeleteBranchs({
      id: record?.id,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsDelete(false);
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

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearch(value);
  }

  const onChangeRegionFilter = async (value: any) => {
    setRegionFilter(value);
  }

  useEffect(() => {
    fetchRegionData();
    fetchBranchData();
  }, [pageNumber, pageSize, offset, regionFilter, search]);

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Cabang Managemen
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Button
          size="large"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsAdd(!isAdd);
            fetchRegionData();
          }}
        >
          Buat Cabang Baru
        </Button>
      </Flex><Flex align='flex-start' justify='space-between' style={{ marginBottom: Spaces.x16 }}>
        <Space>
          <Select
            showSearch
            placeholder="Pilih Region"
            optionFilterProp="label"
            value={regionFilter}
            onChange={onChangeRegionFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 200 }}
            options={regionOptions}
            allowClear />
        </Space>
        <Space>
          <Search
            placeholder="Input ticket number"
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
            showTotal: (total) => `Total ${total} Cabang`,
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
      <BranchsAdd
        title="Buat Cabang Baru"
        isModalOpen={isAdd}
        isLoading={loadState === LoadState.loading}
        options={regionOptions}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
        }}
      />
      <BranchsEdit
        title="Ubah Cabang"
        isModalOpen={isEdit}
        options={regionOptions}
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
