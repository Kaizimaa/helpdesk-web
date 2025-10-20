import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import { ErrorResponse, RegionResponse } from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUseDeleteRegions {
  id: any;
  onStart: () => void;
  onSuccess: (meta: RegionResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UseDeleteRegions implements BaseUseCase {
  repository = new HelpdeskRepository();
  id: any;
  onStart: () => void;
  onSuccess: (meta: RegionResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    id,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUseDeleteRegions) {
    this.id = id;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.deleteRegions(this.id);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta.status)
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
