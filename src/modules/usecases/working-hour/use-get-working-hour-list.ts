import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { ErrorResponse, WorkingHoursListResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetWorkingHourList {
  onStart: () => void;
  onSuccess: (response: WorkingHoursListResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
  pageable: boolean;
  page?: number;
  size?: number;
  regionId?: number | null;
  isActived?: boolean | null;
  search?: string;
}

export default class UseGetWorkingHourList implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: WorkingHoursListResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
  pageable: boolean;
  page?: number;
  size?: number;
  constructor({
    pageable,
    page,
    size,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetWorkingHourList) {
    this.pageable = pageable;
    this.page = page;
    this.size = size;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.workingHourList(
        this.pageable,
        this.page,
        this.size,
      );
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data);
      } else {
        this.onError?.(data as ErrorResponse);
      }
    } catch (error) {
      if (typeof this.onError === 'function') {
        this.onError(error as ErrorResponse);
      }
    } finally {
      if (typeof this.onFinish === 'function') {
        this.onFinish();
      }
    }
  }
}
