'use client';
import { ColumnsType } from 'antd/es/table';
import { useEffect, useState } from 'react';
import LoadState from '@/utils/load_state';
import {
  Button,
  Card,
  Dropdown,
  Flex,
  Input,
  Segmented,
  Select,
  Skeleton,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { Cell } from '@/modules/entities/cell';
import { AddTicketsPayload, RegionResponse, Tickets } from '@/modules/domain/helpdesk-domain';
import {
  BarsOutlined,
  DownloadOutlined,
  EyeOutlined,
  IssuesCloseOutlined,
  MoreOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import 'dayjs/locale/id';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { BoxShadow, Heading, Spaces } from '@/themes/foundation';
import { useRouter } from 'next/navigation';
import { TicketsType } from '@/modules/entities/table_tickets';
import UseGetTicketsList from '@/modules/usecases/tickets/use-get-ticket-list';
import UseGetBranchsList from '@/modules/usecases/branchs/use-get-branchs-list';
import UseGetDepartmentsList from '@/modules/usecases/departments/use-get-department-list';
import UseGetConstraintCategoryList from '@/modules/usecases/constraint-category/use-get-constraint-category-list';
import { openNotification } from '@/components/notification';
import TicketsUserAdd from './add';
import UsePostAddTickets from '@/modules/usecases/tickets/use-post-add-ticket';
import { AUTH_TOKEN } from '@/constant/constant';
import { decode, JwtPayload } from 'jsonwebtoken';
import { getPriorityTicket, getStatusTicket } from '@/utils/constant';
import UseGetTicketsDownload from '@/modules/usecases/tickets/use-get-download-ticket';
import DownloadTickets from './report';
import { getCookie } from 'cookies-next';
import type { GetProps, SelectProps } from 'antd';
import UseGetRegionsList from '@/modules/usecases/regions/use-get-regions-list';
import CustomDialog, { DialogType } from '@/components/dialog';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.locale('id');

type OptionRule = {
  value: string | number,
  label: string
}

export default function TicketsPage() {
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [dataSource, setDataSource] = useState<any[]>([]);
  const [columns, setColumns] = useState<ColumnsType<TicketsType>>();
  const [isAdd, setIsAdd] = useState(false);
  const [regionId, setRegionId] = useState<any>();
  const [departments, setDepartments] = useState<any[]>([]);
  const [regions, setRegions] = useState<any[]>([]);
  const [branchs, setBranchs] = useState<any[]>([]);
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState('');
  const [roles, setRoles] = useState<string>('');
  const [constraintCategory, setConstraintCategory] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [isDownload, setIsDownload] = useState(false);
  const [pageable, setPageable] = useState<boolean>(true);
  const [segmentedValue, setSegmentedValue] = useState<string>('');
  const [excludeStatus, setExcludeStatus] = useState<string | null>('CLOSED');
  const [showDepartmentFilter, setShowDepartmentFilter] = useState<boolean>(true);
  const [showBranchFilter, setShowBranchFilter] = useState<boolean>(true);
  const [isActiveSegment, setIsActiveSegment] = useState<boolean>(true);
  const [dateFilter, setDateFilter] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<string | null>(null);
  const [branchFilter, setBranchFilter] = useState<string | null>(null);
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null);

  const [departementOptions, setDepartementOptions] = useState<SelectProps['options']>([]);
  const [regionOptions, setRegionOptions] = useState<SelectProps['options']>([]);
  const [branchOptions, setBranchOptions] = useState<SelectProps['options']>([]);

  const statusOptions: SelectProps['options'] = [
    {
      value: "OPEN",
      label: "OPEN"
    },
    {
      value: "DISPOSITION",
      label: "DISPOSITION"
    },
  ]
  const priorityOptions: SelectProps['options'] = [
    {
      value: "LOW",
      label: "LOW"
    },
    {
      value: "MIDDLE",
      label: "MIDDLE"
    },
    {
      value: "HIGH",
      label: "HIGH"
    },
  ]

  const Router = useRouter();
  const { Search } = Input;

  type SearchProps = GetProps<typeof Input.Search>;

  const menus = [
    {
      key: 0,
      label: 'Lihat Detail',
      render: <EyeOutlined />,
      onPress: (cell: any) => {
        Router.push(`/ticket/${cell.key}`);
      },
    },
  ];

  const getInfo = () => {
    const token = getCookie(AUTH_TOKEN);
    if (token) {
      const decodeToken = decode(token) as JwtPayload;
      const roles = decodeToken?.user?.role?.name;
      setRoles(roles);
      const region = decodeToken?.user.organize?.region?.id;
      setRegionId(region);
    }
  }

  const onGetConstraintCategoryList = () => {
    new UseGetConstraintCategoryList({
      onStart: () => { },
      onSuccess: (response: any) => {
        setConstraintCategory(response.data);
      },
      onError: () => { },
    }).execute();
  }

  const onGetDepartmentsList = () => {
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
          setDepartementOptions(options);
        }
      },
      onError: () => { },
    }).execute();
  }
  const onGetRegionList = () => {
    new UseGetRegionsList({
      isActived: true,
      pageable: false,
      onStart: () => { },
      onSuccess: (response) => {
        setRegions(response.data);

        const options = response.data.map((region: { id: number; name: string }): OptionRule => ({
          value: region.id,
          label: region.name,
        }));
        setRegionOptions(options);
      },
      onError: () => { },
    }).execute();
  }

  const onGetBranchsList = () => {
    new UseGetBranchsList({
      isActived: true,
      pageable: false,
      regionId: regionId,
      onStart: () => { },
      onSuccess: (response: any) => {
        setBranchs(response.data);

        const options = response.data.map((branch: { id: number; name: string }): OptionRule => ({
          value: branch.id,
          label: branch.name,
        }));
        setBranchOptions(options);
      },
      onError: () => { },
    }).execute();
  }

  const onGetTicketsList = async () => {
    new UseGetTicketsList({
      pageable: pageable,
      page: pageNumber,
      size: pageSize,
      department: departmentFilter,
      region: regionFilter,
      branch: branchFilter,
      status: statusFilter,
      priority: priorityFilter,
      excludeStatus: excludeStatus,
      search: search,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        if (response) {
          const data = response.data;
          setupDataSource(data);
          setPageable(true);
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
  const onDownload = (val: any) => {
    const date = val.date[0] ? dayjs(val.date[0]).format('YYYY-MM-DD') : '';
    const date2 = val.date[1] ? dayjs(val.date[1]).format('YYYY-MM-DD') : '';
    new UseGetTicketsDownload({
      start: date,
      end: date2,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        const blob = new Blob([response]);
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Report-Ticket/${date}-${date2}.xlsx`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        setIsDownload(false);
        setLoadState(LoadState.success);
      },

      onError: (error) => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }

  const setupColumns = () => {
    const titles = [
      'No',
      'No Ticket',
      'Tanggal',
      'Kepemilikan',
      'Status',
      'Kategori Kendala',
      'Prioritas',
      '',
    ];
    const keys = [
      'no',
      'numberTicket',
      'createdAt',
      'ownership',
      'status',
      'constraintCategory',
      'priority',
      'key',
    ];
    const columns: ColumnsType<TicketsType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      if (index == 3) {
        const render = (_: any, cell: any) => {
          const tags = [];
          if (cell.departmentName) {
            tags.push(<Tag key="region">{"Dept. " + cell.departmentName}</Tag>);
          }
          if (cell.region) {
            tags.push(<Tag key="region">{cell.region}</Tag>);
          }
          if (cell.branch) {
            tags.push(<Tag key="branch">{cell.branch}</Tag>);
          }
          return <>{tags}</>;
        };
        item.render = render;
      }
      if (index === 4) {
        const render = (_: any, cell: any) => {
          const color = getStatusTicket(cell.status);
          return <Tag color={color}>{cell.status}</Tag>;
        };
        item.render = render;
      }
      if (index === 5) {
        const render = (_: any, cell: any) => {
          return <Tag>{cell.constraintCategory}</Tag>;
        };
        item.render = render;
      }
      if (index === 6) {
        const render = (_: any, cell: any) => {
          const color = getPriorityTicket(cell.priority);
          return <Tag color={color}>{cell.priority}</Tag>;
        };
        item.render = render;
      }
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

  function renderMenu(cell: Tickets) {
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
    let attachments: any[] = [];
    if (val.file.fileList) {
      attachments = val.file.fileList.map((file: any) => file.originFileObj);
    }

    const payload: AddTicketsPayload = {
      description: val.description,
      departmentId: val.department,
      constraintCategoryId: val.category,
      branchId: val.branch,
      attachments: attachments,
    };

    new UsePostAddTickets({
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        setIsAdd(false);
        onGetTicketsList();
        openNotification(response.message);
      },
      onError: (error) => {
        setLoadState(LoadState.error);
        if (error) {
          let errorMessage;
          const errors = error.data?.error;
          if (Array.isArray(errors)) {
            errorMessage = errors[0];
          }
          setErrorMessage(error.meta?.message + ' : ' + errorMessage);
          setErrorBody(error.meta.status);
        }
      },
    }).execute();
  }

  function setupDataSource(response: Tickets[]) {
    const dataSource = response.map((value, index) => ({
      no: offset + index + 1,
      key: value.id,
      createdAt: value.createdAt
        ? dayjs(value.createdAt).tz('UTC').format('DD-MM-YYYY')
        : '',
      numberTicket: value.ticketNumber,
      departmentName: value.office?.department?.name,
      region: value.office?.region?.name,
      branch: value.office?.branch?.name,
      status: value.status,
      constraintCategory: value?.constraintCategory,
      priority: value.priority,
    }));
    setDataSource(dataSource);
  }

  const onSearch: SearchProps['onSearch'] = (value) => {
    setSearch(value);
  }

  const handleSegmentValue = (value: string) => {
    setSegmentedValue(value);

    onClickReset();

    if (value == "CLOSED") {
      setIsActiveSegment(false);
      setStatusFilter(value);
      setExcludeStatus(null);
    } else {
      setIsActiveSegment(true);
      setStatusFilter(null);
      setExcludeStatus("CLOSED");
    }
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

  const onChangeStatusFilter = (value: any) => {
    setStatusFilter(value);
  }

  const onChangePriorityFilter = (value: any) => {
    setPriorityFilter(value);
  }

  const onClickReset = () => {
    setDateFilter(null);
    setDepartmentFilter(null);
    setRegionFilter(null);
    setBranchFilter(null);
    setStatusFilter(null);
    setPriorityFilter(null);
    setShowDepartmentFilter(true);
    setShowBranchFilter(true);
  }


  useEffect(() => {
    getInfo();
    setupColumns();
    onGetTicketsList();
    onGetDepartmentsList();
    onGetRegionList();
    onGetBranchsList();
  }, [
    pageable,
    pageSize,
    pageNumber,
    offset,
    search,
    segmentedValue,
    statusFilter,
    excludeStatus,
    dateFilter,
    departmentFilter,
    regionFilter,
    branchFilter,
    statusFilter,
    priorityFilter
  ]);

  return (
    <div>
      <Flex align="center" style={{ marginBottom: Spaces.x16 }}>
        <Typography.Title
          level={Heading.h4}
          style={{ width: '100%', marginTop: Spaces.x0 }}
        >
          Ticket
        </Typography.Title>
        <div style={{ width: Spaces.x16 }} />
        <Space>
          <Button
            size="large"
            type="primary"
            icon={<DownloadOutlined />}
            onClick={() => setIsDownload(!isDownload)}
            hidden={(roles === 'USER')}
          >
            Download Report Ticket
          </Button>
          <Button
            size="large"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setIsAdd(!isAdd);
              onGetDepartmentsList();
              onGetBranchsList();
              onGetConstraintCategoryList();
            }}
          >
            Buat Ticket Baru
          </Button>
        </Space>
      </Flex>
      <Segmented
        options={[
          { label: 'Active Ticket', value: '', icon: <BarsOutlined /> },
          { label: 'Closed Ticket', value: 'CLOSED', icon: <IssuesCloseOutlined /> },
        ]}
        style={{ marginBottom: Spaces.x12 }}
        value={segmentedValue}
        onChange={handleSegmentValue} />
      <Flex align='flex-start' justify='space-between' style={{ marginBottom: Spaces.x16 }}>
        <Space>
          {/* <Select
            showSearch
            placeholder="Pilih Department"
            optionFilterProp="label"
            value={departmentFilter}
            onChange={onChangeDepartmentFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 200 }}
            options={departementOptions}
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
            allowClear /> */}
          {isActiveSegment && (
            <Select
              showSearch
              placeholder="Pilih Status"
              optionFilterProp="label"
              value={statusFilter}
              onChange={onChangeStatusFilter}
              filterOption={(input, option) => {
                return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
              }}
              style={{ width: 150 }}
              options={statusOptions}
              allowClear
            />
          )}
          {/* <Select
            showSearch
            placeholder="Pilih Prioritas"
            optionFilterProp="label"
            value={priorityFilter}
            onChange={onChangePriorityFilter}
            filterOption={(input, option) => {
              return typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase());
            }}
            style={{ width: 150 }}
            options={priorityOptions}
            allowClear
          /> */}
        </Space>
        <Space>
          <Search
            placeholder="Input ticket number"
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
            showTotal: (total) => `Total ${total} Ticket`,
            onChange: (page, pageSize) => {
              setPageNumber(page - 1);
              setPageSize(pageSize);
            },
          }}
        />
      </Skeleton>
      <DownloadTickets
        title={'Download Report Ticket'}
        isModalOpen={isDownload}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsDownload(false)}
        onSave={(val) => onDownload(val)}
      />
      <TicketsUserAdd
        title="Buat Ticket Baru"
        isModalOpen={isAdd}
        roles={roles}
        isLoading={loadState === LoadState.loading}
        category={constraintCategory}
        departments={departments}
        branchs={branchs}
        onCancel={() => setIsAdd(false)}
        onSave={(name) => {
          onAdd(name);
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
