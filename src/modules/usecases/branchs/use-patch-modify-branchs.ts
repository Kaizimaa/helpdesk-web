import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  BranchResponse,
  BranchsPayload,
  ErrorResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUsePutModifyBranchs {
  payload: BranchsPayload;
  id: any;
  onStart: () => void;
  onSuccess: (meta: BranchResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UsePutModifyBranchs implements BaseUseCase {
  repository = new HelpdeskRepository();
  id: any;
  payload: BranchsPayload;
  onStart: () => void;
  onSuccess: (meta: BranchResponse) => void;
  onError?: (error: ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    id,
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUsePutModifyBranchs) {
    this.id = id;
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.modifyBranchs(
        this.payload,
        this.id,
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
