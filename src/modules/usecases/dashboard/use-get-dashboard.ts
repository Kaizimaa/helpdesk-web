import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { Dashboard, V1ErrorResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseGetDashboard {
  onStart: () => void;
  onSuccess: (response: Dashboard[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  start?: any;
  end?: any;
}

export default class UseGetDashboard implements BaseUseCase {
  repository = new HelpdeskRepository();
  onStart: () => void;
  onSuccess: (response: Dashboard[]) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
  start?: any;
  end?: any;

  constructor({
    start,
    end,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseGetDashboard) {
    this.start = start;
    this.end = end;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.dashboard(this.start, this.end);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data.data as Dashboard[]);
      } else {
        this.onError?.(data as V1ErrorResponse);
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
