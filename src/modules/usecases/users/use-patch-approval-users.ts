import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  ModifyUsersPayload,
  V1ErrorResponse,
  V1MetaResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUsePutAprrovalUsers {
  payload: ModifyUsersPayload;
  nip: any;
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UsePutApprovalUsers implements BaseUseCase {
  repository = new HelpdeskRepository();
  nip: any;
  payload: ModifyUsersPayload;
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    nip,
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUsePutAprrovalUsers) {
    this.nip = nip;
    this.payload = payload;
    this.onStart = onStart;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this.onFinish = onFinish;
  }

  async execute() {
    this.onStart();
    try {
      const { data } = await this.repository.approvalUsers(
        this.payload,
        this.nip,
      );
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data.meta);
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
