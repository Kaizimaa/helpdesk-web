'use client';
import { openNotification } from '@/components/notification';
import { DispositionPayload } from '@/modules/domain/helpdesk-domain';
import { TicketsType } from '@/modules/entities/table_tickets';
import UseGetDetailTicketList from '@/modules/usecases/tickets/use-get-detail-ticket-list';
import UsePutProcessTickets from '@/modules/usecases/tickets/use-patch-process-ticket';
import { Spaces } from '@/themes/foundation';
import LoadState from '@/utils/load_state';
import {
  ArrowLeftOutlined,
  CloseOutlined,
  EyeOutlined,
  SendOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import {
  Row,
  Col,
  Tag,
  Divider,
  Typography,
  Button,
  Space,
  Modal,
  List,
  CollapseProps,
  Collapse,
} from 'antd';
import Table, { ColumnsType } from 'antd/es/table';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DispositionTicket from './dispostion';
import { getPriorityTicket, getStatusTicket } from '@/utils/constant';
import { DialogIconColor } from '@/themes/color_token';
import UseGetUsersList from '@/modules/usecases/users/use-get-users-list';
import UsePutDispositionTickets from '@/modules/usecases/tickets/use-patch-dispostion-ticket';
import ClosedTicket from './close';
import UsePutClosedTickets from '@/modules/usecases/tickets/use-patch-closed.ticket';
import UseGetTicketPreview from '@/modules/usecases/tickets/use-get-ticket-preview';
import CustomDialog, { DialogType } from '@/components/dialog';
import { decode, JwtPayload } from 'jsonwebtoken';
import { AUTH_TOKEN } from '@/constant/constant';
import { Cell } from '@/modules/entities/cell';
import dayjs from 'dayjs';
import 'dayjs/locale/id';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { getCookie } from 'cookies-next';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.locale('id');

const { Text, Title } = Typography;
export default function DetailTicketPage({
  params,
}: {
  params: { slug: any };
}) {
  const router = useRouter();
  const [loadState, setLoadState] = useState(LoadState.idle);
  const [columns, setColumns] = useState<ColumnsType<TicketsType>>();
  const [isEdit, setIsEdit] = useState(false);
  const [status, setStatus] = useState<string>('');
  const [ticketDetail, setTicketDetail] = useState<any>();
  const [dataSource, setDataSource] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [errorBody, setErrorBody] = useState<any>('');
  const [record, setRecord] = useState<TicketsType>();
  const [images, setImages] = useState<string>('');
  const [document, setDocument] = useState<any>(null);
  const [isProcess, setIsProcess] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [roles, setRoles] = useState<any | null>(null);
  const [isDisposition, setIsDisposition] = useState(false);
  const [isClosed, setIsClosed] = useState(false);
  const [remainingTime, setRemainingTime] = useState<any>('');
  const [processTime, setProcessTime] = useState<any>(null);

  const [name, setName] = useState<any>('');
  const [department, setDepartment] = useState<any>('');

  useEffect(() => {
    onGetDetailTicketList();
    getInfo();
    setupColumns();

    const intervalId = setInterval(() => {
      if (ticketDetail?.targetCompletion) {
        const remainingTime = dayjs(ticketDetail?.targetCompletion).diff(
          dayjs(),
          'milliseconds',
        );
        if (
          ticketDetail?.timeCompletion != null &&
          ticketDetail?.timeCompletion <= ticketDetail?.targetCompletion
        ) {
          setRemainingTime(<Tag color="geekblue">SOLVED</Tag>);
        } else if (remainingTime <= 0) {
          setRemainingTime(<Tag color="red">OVERTIME</Tag>);
        } else {
          const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
          const hours = Math.floor(
            (remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          );
          const minutes = Math.floor(
            (remainingTime % (1000 * 60 * 60)) / (1000 * 60),
          );
          const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
          setRemainingTime(
            `${days} hari ${hours} jam ${minutes} menit ${seconds} detik`,
          );
        }
      }
      if (ticketDetail?.processAt && ticketDetail?.timeCompletion == null) {
        const processTime = dayjs().diff(
          dayjs(ticketDetail?.processAt),
          'milliseconds',
        );
        const days = Math.floor(processTime / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (processTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (processTime % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((processTime % (1000 * 60)) / 1000);
        if (dayjs().diff(ticketDetail?.targetCompletion, 'milliseconds') > 0) {
          setProcessTime(
            <>
              <Tag color="red">
                {days} hari {hours} jam {minutes} menit {seconds} detik
              </Tag>
            </>,
          );
        } else {
          setProcessTime(
            `${days} hari ${hours} jam ${minutes} menit ${seconds} detik`,
          );
        }
      }
    }, 1000);
    return () => clearInterval(intervalId);
  }, [
    ticketDetail?.targetCompletion,
    ticketDetail?.timeCompletion,
    ticketDetail?.processAt,
  ]);
  function getInfo() {
    const token = getCookie(AUTH_TOKEN);
    if (token) {
      const decodeToken = decode(token) as JwtPayload;
      const name = decodeToken?.user?.name;
      const department = decodeToken?.user?.organize?.department?.name;
      setName(name);
      setDepartment(department);
      const roles = decodeToken?.user?.role;
      setRoles(roles);
    }
  }
  function onGetUsersList() {
    let role;
    let departement;

    switch (roles.name) {
      case 'HELPDESK':
        role = roles?.id;
        break;
      default:
        departement = ticketDetail?.constraintCategory?.departmentId?.id;
        break;
    }
    new UseGetUsersList({
      pageable: false,
      roleId: role,
      departmentId: departement,
      onStart: () => { },
      onSuccess: (response: any) => {
        setUsers(response.data);
      },
      onError: () => { },
    }).execute();
  }
  function onGetDetailTicketList() {
    new UseGetDetailTicketList({
      id: params.slug,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setStatus(response.status);
        setupDataSource(response.disposition);
        setTicketDetail(response);
        setLoadState(LoadState.success);
      },
      onError: () => {
        setLoadState(LoadState.error);
      },
    }).execute();
  }
  function processModal() {
    Modal.confirm({
      title: 'Konfirmasi',
      content: 'Apakah Ingin Memproses?',
      onOk: () => {
        onProses();
      },
      onCancel: () => {
        setIsProcess(false);
      },
    });
  }
  function onDisposition(val: any) {
    const payload: DispositionPayload = {
      description: val.description,
      userTo: val.user,
    };
    new UsePutDispositionTickets({
      id: params.slug,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        onGetDetailTicketList();
        setIsDisposition(false);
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

  const getFileExtension = (filename: string) => {
    return filename.split('.').pop()?.toLowerCase();
  };

  function onPreview(fileId: any) {
    const filename = fileId.fileurl.split('/view/')[1];
    new UseGetTicketPreview({
      id: filename,
      onStart: () => { },
      onSuccess: (response: any) => {

        const fileExtension = getFileExtension(fileId.fileurl) ?? '';
        const isImage = ['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension);
        const isDocument = ['pdf'].includes(fileExtension);

        if (isImage) {
          setImages(fileId.fileurl);
          setDocument(null);
        } else if (isDocument) {
          setDocument(fileId.fileurl);
          setImages('');
        } else {
          setImages('');
          setDocument(null);
        }
      },
      onError: (error) => {
        if (error) {
          setErrorMessage(error.message);
          // setErrorBody(error.body);
        }
      },
    }).execute();
  }
  function onClosed(val: any) {
    let attachments: any[] = [];
    if (val.attachments?.fileList) {
      attachments = val.attachments.fileList.map((file: any) => file.originFileObj);
    }
    const payload: DispositionPayload = {
      descriptionCompletion: val.description,
      attachments: attachments,
    };
    new UsePutClosedTickets({
      id: params.slug,
      payload: payload,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        onGetDetailTicketList();
        setIsClosed(false);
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
  function onProses() {
    new UsePutProcessTickets({
      id: params.slug,
      onStart: () => {
        setLoadState(LoadState.loading);
      },
      onSuccess: (response: any) => {
        setLoadState(LoadState.success);
        onGetDetailTicketList();
        setIsEdit(false);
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

  function setupColumns() {
    const titles = ['Ticket Dari', 'Ticket Ke', 'Deskripsi'];
    const keys = ['userFrom', 'userTo', 'description'];
    const columns: ColumnsType<TicketsType> = [];

    titles.map((value, index) => {
      const item: Cell = {
        title: value,
        dataIndex: keys[index],
        key: keys[index],
      };
      columns.push(item);
    });

    setColumns(columns);
  }
  function setupDataSource(response: any) {
    const dataSource = response?.map((value: any) => ({
      userFrom: value.userFrom,
      userTo: value.userTo,
      description: value.description,
    }));
    setDataSource(dataSource);
  }
  function areaOne() {
    return (
      <>
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>No Tiket:</Text>{' '}
            <Text>{ticketDetail?.ticketNumber}</Text>
          </Col>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Cabang:</Text>
            {ticketDetail?.region && (
              <Tag color='blue-inverse'>
                {ticketDetail?.region?.name}
              </Tag>
            )}
            {ticketDetail?.branch && (
              <Tag color='blue-inverse'>
                {ticketDetail?.branch?.name}
              </Tag>
            )}
          </Col>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Status:</Text>
            <Tag color={getStatusTicket(ticketDetail?.status)}>
              {ticketDetail?.status}
            </Tag>
          </Col>

          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Permasalahan:</Text>{' '}
            <Text>{ticketDetail?.constraintCategory?.name}</Text>
          </Col>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Prioritas:</Text>
            <Tag color={getPriorityTicket(ticketDetail?.priority)}>
              {ticketDetail?.priority}
            </Tag>
          </Col>

          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Tanggal Dibuat:</Text>{' '}
            <Text>
              {ticketDetail?.createdAt
                ? dayjs(ticketDetail?.createdAt).tz('UTC').format('YYYY-MM-DD HH:mm:ss')
                : ''}
            </Text>
          </Col>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Tanggal Diproses:</Text>{' '}
            <Text>
              {ticketDetail?.processAt
                ? dayjs(ticketDetail?.processAt).format('DD MMM YYYY HH:mm:ss')
                : ''}
            </Text>
          </Col>

          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Target Penyelesaian:</Text>
            <Text>
              {ticketDetail?.targetCompletion
                ? dayjs(ticketDetail?.targetCompletion).format('DD MMM YYYY HH:mm:ss')
                : ''}
            </Text>
          </Col>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Actual Penyelesaian:</Text>
            <Text>
              {ticketDetail?.timeCompletion
                ? dayjs(ticketDetail?.timeCompletion)
                  .format('DD MMM YYYY HH:mm:ss')
                : ''}
              {ticketDetail?.timeCompletion &&
                ticketDetail?.targetCompletion ? (
                dayjs(ticketDetail?.timeCompletion).isAfter(
                  dayjs(ticketDetail?.targetCompletion),
                ) ? (
                  <Tag color="red">OVERTIME</Tag>
                ) : (
                  <Tag color="green">UNDERTIME</Tag>
                )
              ) : (
                ''
              )}
            </Text>
          </Col>

          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Estimasi:</Text>
            <Text>
              {ticketDetail?.targetCompletion && ticketDetail?.processAt
                ? (() => {
                  const diffInMinutes = dayjs(
                    ticketDetail?.targetCompletion,
                  ).diff(dayjs(ticketDetail?.processAt), 'minutes');
                  if (diffInMinutes < 60) {
                    return `${diffInMinutes} Menit`;
                  } else if (diffInMinutes < 1440) {
                    // 1440 minutes = 24 hours
                    return `${Math.floor(diffInMinutes / 60)} Jam`;
                  } else {
                    return `${Math.floor(diffInMinutes / 1440)} Hari`;
                  }
                })()
                : ''}
            </Text>
          </Col>
          <Col span={12}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Waktu Tersisa:</Text>
            <Text>{remainingTime}</Text>
          </Col>

          <Col span={24}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Penyelesaian:</Text>
            <Text>
              {ticketDetail?.targetCompletion &&
                ticketDetail?.timeCompletion ? (
                <Tag
                  color={
                    ticketDetail?.timeCompletion <
                      ticketDetail?.targetCompletion
                      ? 'blue'
                      : 'red'
                  }
                >
                  {processTime ||
                    (ticketDetail?.timeCompletion <
                      ticketDetail?.targetCompletion
                      ? 'UNDERTIME'
                      : 'OVERTIME')}
                </Tag>
              ) : (
                processTime
              )}
            </Text>
          </Col>

          <Col span={24}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Deskripsi:</Text>
            <p>{ticketDetail?.description}</p>
          </Col>
          <Col span={24}>
            <Text style={{ color: '#000', fontWeight: 600 }}>Deskripsi Penyelesaian:</Text>
            <p>{ticketDetail?.descriptionCompletion}</p>
          </Col>
        </Row>
      </>
    );
  }
  function areaTwo() {
    return (
      <>
        <List
          itemLayout="horizontal"
          dataSource={ticketDetail?.attachment?.filter(((item: { label: string; }) => item.label === 'ISSUE'))}
          renderItem={(item: any) => (
            <List.Item
              actions={[
                <Button
                  type="link"
                  onClick={() => {
                    onPreview(item);
                    setIsPreview(true);
                  }}
                  icon={<EyeOutlined />}
                />,
              ]}
              style={{
                marginTop: '10px',
                border: '1px solid #f0f0f0',
                borderRadius: '8px',
                marginBottom: '10px',
                padding: '10px 15px',
              }}
            >
              <List.Item.Meta
                title={
                  <span>
                    <Tag
                      color={DialogIconColor.warning}
                      style={{ marginRight: '8px' }}
                    >
                      File
                    </Tag>
                    {item.filename.split(' ')[0]}
                  </span>
                }
                description={item.filetype}
              />
            </List.Item>
          )}
        />
      </>
    );
  }

  function areaThree() {
    return (
      <>
        <List
          itemLayout="horizontal"
          dataSource={ticketDetail?.attachment?.filter(((item: { label: string; }) => item.label === 'RESOLUTION'))}
          renderItem={(item: any) => (
            <List.Item
              actions={[
                <Button
                  type="link"
                  onClick={() => {
                    onPreview(item);
                    setIsPreview(true);
                  }}
                  icon={<EyeOutlined />}
                />,
              ]}
              style={{
                marginTop: '10px',
                border: '1px solid #f0f0f0',
                borderRadius: '8px',
                marginBottom: '10px',
                padding: '10px 15px',
              }}
            >
              <List.Item.Meta
                title={
                  <span>
                    <Tag
                      color={DialogIconColor.warning}
                      style={{ marginRight: '8px' }}
                    >
                      File
                    </Tag>
                    {item.filename.split(' ')[0]}
                  </span>
                }
                description={item.filetype}
              />
            </List.Item>
          )}
        />
      </>
    );
  }
  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: <Title level={5}>Informasi Tiket</Title>,
      children: areaOne(),
    },
    {
      key: '2',
      label: <Title level={5}>Lampiran <Tag color="blue">{ticketDetail?.attachment?.filter(((item: { label: string; }) => item.label === 'ISSUE')).length}</Tag></Title>,
      children: areaTwo(),
    },
    {
      key: '3',
      label: <Title level={5}>Lampiran Penyelesaian <Tag color="blue">{ticketDetail?.attachment?.filter(((item: { label: string; }) => item.label === 'RESOLUTION')).length}</Tag></Title>,
      children: areaThree(),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: Spaces.x16 }}>
        <Button
          type="link"
          onClick={() => router.back()}
          icon={<ArrowLeftOutlined />}
          style={{ marginBottom: Spaces.x16, paddingLeft: 0 }}
        >
          Kembali
        </Button>
        <Space style={{ float: 'right' }}>
          {(ticketDetail?.disposition?.length === 0) && roles?.name === "SUPERVISOR" && status !== "CLOSED" ? (
            <>
              <Button
                hidden={["PROGRESS"].includes(status)}
                style={{ float: 'right' }}
                size="large"
                type="primary"
                icon={<SyncOutlined />}
                onClick={() => processModal()}
              >
                Proses
              </Button>
              <Button
                hidden={["PROGRESS"].includes(status)}
                size="large"
                type="primary"
                icon={<SendOutlined />}
                onClick={() => {
                  setIsDisposition(!isDisposition);
                  onGetUsersList();
                }}
              >
                Disposisi
              </Button>
              <Button
                style={{ float: 'right' }}
                hidden={["OPEN", "DISPOSITION"].includes(status) || (name != ticketDetail?.processBy)}
                size="large"
                type="primary"
                icon={<CloseOutlined />}
                onClick={() => setIsClosed(!isClosed)}
              >
                Close
              </Button>
            </>
          ) : null}
          {(ticketDetail?.disposition[0]?.userTo === name) && roles?.name === "HELPDESK" && status !== "CLOSED" ? (
            <>
              <Button
                hidden={["PROGRESS"].includes(status)}
                style={{ float: 'right' }}
                size="large"
                type="primary"
                icon={<SyncOutlined />}
                onClick={() => processModal()}
              >
                Proses
              </Button>
              <Button
                hidden={["PROGRESS"].includes(status)}
                size="large"
                type="primary"
                icon={<SendOutlined />}
                onClick={() => {
                  setIsDisposition(!isDisposition);
                  onGetUsersList();
                }}
              >
                Disposisi
              </Button>
              <Button
                style={{ float: 'right' }}
                hidden={["OPEN", "DISPOSITION"].includes(status) || (name != ticketDetail?.processBy)}
                size="large"
                type="primary"
                icon={<CloseOutlined />}
                onClick={() => setIsClosed(!isClosed)}
              >
                Close
              </Button>
            </>
          ) : null}
          {(ticketDetail?.disposition.length === 0) && (department == ticketDetail?.constraintCategory?.departmentId?.name) && roles?.name === "HELPDESK" && status !== "CLOSED" ? (
            <>
              <Button
                hidden={["PROGRESS"].includes(status)}
                style={{ float: 'right' }}
                size="large"
                type="primary"
                icon={<SyncOutlined />}
                onClick={() => processModal()}
              >
                Proses
              </Button>
              <Button
                hidden={["PROGRESS"].includes(status)}
                size="large"
                type="primary"
                icon={<SendOutlined />}
                onClick={() => {
                  setIsDisposition(!isDisposition);
                  onGetUsersList();
                }}
              >
                Disposisi
              </Button>
              <Button
                style={{ float: 'right' }}
                hidden={["OPEN", "DISPOSITION"].includes(status) || (name != ticketDetail?.processBy)}
                size="large"
                type="primary"
                icon={<CloseOutlined />}
                onClick={() => setIsClosed(!isClosed)}
              >
                Close
              </Button>
            </>
          ) : null}
        </Space>
      </div>
      <Collapse items={items} defaultActiveKey={['1']} />
      <Divider />
      <Title style={{ marginBottom: Spaces.x16 }} level={4}>
        Histori Disposisi
      </Title>
      <Table
        style={{ width: '100%' }}
        dataSource={dataSource}
        columns={columns}
        size="small"
        pagination={false}
      />
      <DispositionTicket
        title="Disposisi Tiket"
        isModalOpen={isDisposition}
        user={users}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsDisposition(false)}
        onSave={(val) => {
          onDisposition(val);
        }}
      />
      <CustomDialog
        isModalOpen={isPreview}
        type={DialogType.warning}
        title=""
        message=""
        images={images}
        document={document}
        isClosable={true}
        onClose={() => setIsPreview(false)}
      />
      <ClosedTicket
        title="Tutup Tiket"
        isModalOpen={isClosed}
        isLoading={loadState === LoadState.loading}
        onCancel={() => setIsClosed(false)}
        onSave={(val) => {
          onClosed(val);
        }}
      />
    </div>
  );
}
