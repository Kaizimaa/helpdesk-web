import BaseUseCase from '@/modules/base-use-case';
import { Tickets, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';
import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';

export interface IUseGetTickets {
  pageable: boolean;
  page: number;
  size: number;
  department?: string | null;
  region?: string | null;
  branch?: string | null;
  status?: string | null;
  priority?: string | null;
  excludeStatus?: string | null;
  search: any;
  onStart: () => void;
  onSuccess: (response: Tickets[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseGetTicketsList implements BaseUseCase {
  repository = new HelpdeskRepository();
  pageable: boolean;
  page: number;
  size: number;
  department?: string | null;
  region?: string | null;
  branch?: string | null;
  status?: string | null;
  priority?: string | null;
  excludeStatus?: string | null;
  search: any;
  onStart: () => void;
  onSuccess: (response: Tickets[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    pageable,
    page,
    size,
    department,
    region,
    branch,
    status,
    priority,
    excludeStatus,
    search,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetTickets) {
    this.pageable = pageable;
    this.page = page;
    this.size = size;
    this.department = department;
    this.region = region;
    this.branch = branch;
    this.status = status;
    this.priority = priority;
    this.excludeStatus = excludeStatus;
    this.search = search;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();

    try {
      const { data } = await this.repository.ticketsList(
        this.pageable, 
        this.page, 
        this.size, 
        this.department,
        this.region,
        this.branch,
        this.status,
        this.priority, 
        this.excludeStatus, 
        this.search);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data as any);
      } else {
        this.onError?.(data.meta as V1ErrorResponse);
      }
    } catch (error) {
      if (typeof this.onError === 'function') {
        this.onError(error as V1ErrorResponse);
      }
    } finally {
      if (typeof this.onFinish === 'function') {
        this.onFinish();
      }
    }
  }
}
