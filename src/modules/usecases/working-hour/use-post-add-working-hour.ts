import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  ErrorResponse,
  WorkingHourResponse,
  WorkingHoursPayload,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUsePostAddWorkingHour {
  payload: WorkingHoursPayload;
  onStart: () => void;
  onSuccess: (meta: WorkingHourResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UsePostAddWorkingHour implements BaseUseCase {
  repository = new HelpdeskRepository();
  payload: WorkingHoursPayload;
  onStart: () => void;
  onSuccess: (meta: WorkingHourResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUsePostAddWorkingHour) {
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.addWorkingHours(this.payload);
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
