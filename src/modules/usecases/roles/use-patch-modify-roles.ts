import HelpdeskRepository from '@/modules/repositories/helpdesk-repository';
import BaseUseCase from '@/modules/base-use-case';
import {
  ModifyRolesPayload,
  V1ErrorResponse,
  V1MetaResponse,
} from '@/modules/domain/helpdesk-domain';
import { SUCCESS_CODE } from '@/constant/constant';

export interface IUsePutModifyRoles {
  payload: ModifyRolesPayload;
  id: any;
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;
}

export default class UsePutModifyRoles implements BaseUseCase {
  repository = new HelpdeskRepository();
  id: any;
  payload: ModifyRolesPayload;
  onStart: () => void;
  onSuccess: (meta: V1MetaResponse) => void;
  onError?: (error: V1ErrorResponse) => void;
  onFinish?: () => void;

  constructor({
    id,
    payload,
    onStart,
    onSuccess,
    onError,
    onFinish,
  }: IUsePutModifyRoles) {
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
      const { data } = await this.repository.modifyRoles(this.payload, this.id);
      if (
        data.meta?.status !== undefined &&
        SUCCESS_CODE.includes(data.meta?.status)
      ) {
        this.onSuccess(data.meta);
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
